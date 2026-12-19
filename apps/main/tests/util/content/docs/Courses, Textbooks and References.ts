import { expect, type Locator } from '@playwright/test'
import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as catalog from '@cs-first-aid/bibkit/catalog'
import * as bib from '@cs-first-aid/bibkit/bib'
import * as i18n from '@cs-first-aid/bibkit/i18n'
// @ts-ignore [cssesc doesn't have ts support]
import cssesc from "cssesc";
import * as util from '@cs-first-aid/util'

async function check_links(container: Locator, links: types_data.Link[]) {
  const metadata = links.map(link => typeof link === 'string' ? { link } : link)
  const rendered_links = container.locator('.Link')
  const anchors = rendered_links.getByRole('link')
  await expect(anchors).toHaveText(metadata.map(link => link.display_text ?? link.link))
  expect(await anchors.evaluateAll(elements => elements.map(element => [ element.getAttribute('href'), element.getAttribute('type') ]))).toEqual(metadata.map(link => [ link.link, link['Content-Type'] ?? null ]))
  await expect(rendered_links.locator('.note')).toHaveText(metadata.map(link => link.note).filter(note => note !== undefined)) // An empty expected array still asserts that the locator matches no elements.
  await expect(rendered_links.locator('.license')).toHaveText(metadata.map(link => link.license).filter(license => license !== undefined))
}

export function locate_references(main: Locator, scope_name: types_data.Scope_Name) {
  const CSS_escaped_scope_name = cssesc(JSON.stringify(scope_name), util.cssesc_options)
  return main.locator(`.References[data-scope_name="${CSS_escaped_scope_name}"]`)
}

export async function check_references(main: Locator, references: types_data.Scoped_References) {
  const language = await main.evaluate(element => element.ownerDocument.documentElement.lang)
  const labels = i18n.get_custom_label(language)
  const References_locators = await main.locator('.References').all()
  for (const locator of References_locators) {
    // basic
    const CSL_entries = await locator.locator('.Bibliography > .entry.CSL').all()
    await expect(locator).toHaveAttribute('data-scope_name')
    const scope_name = JSON.parse((await locator.getAttribute('data-scope_name'))!) as types_data.Scope_Name
    const material_segment = bib.get_scoped_references(references, scope_name)
    if (!Array.isArray(material_segment)) { throw new TypeError(`The incoming materials do not form an array. Scope name: ${JSON.stringify(scope_name)}`) }
    expect(material_segment.length).toEqual(CSL_entries.length)
    // custom data
    for (const [ index, material ] of material_segment.entries()) {
      if (material.custom !== undefined) {
        const custom_div: Locator = CSL_entries[index]!.locator(':scope > .custom')
        await expect(custom_div).toHaveCount(1)
        const institution = custom_div.locator(':scope > .institution')
        if (material.custom.institution?.length) {
          const institutions = typeof material.custom.institution === 'string' ? [ material.custom.institution ] : material.custom.institution
          await expect(institution).toHaveCount(1)
          await expect(institution.locator(':scope > .label')).toHaveText(i18n.format_field_label(labels.institution, language))
          await expect(institution.getByRole('list').getByRole('listitem')).toHaveText(institutions)
        }
        else { await expect(institution).toHaveCount(0) }
        if (material.custom.lecturer !== undefined) {
          const lecturer_element: Locator = custom_div.locator(':scope > .lecturer')
          const rendered_lecturer: string = catalog.get_rendered_names(material.custom.lecturer, { full_name: true })
          const expected = `${i18n.format_field_label(labels.lecturer, language, { inline: true })}${rendered_lecturer}`
          await expect(lecturer_element).toHaveText(expected)
        }
        if (material.custom.suggested_playback_speed !== undefined) {
          const suggested_playback_speed = custom_div.locator(':scope > .suggested_playback_speed')
          await expect(suggested_playback_speed.locator(':scope > .label')).toHaveText(i18n.format_field_label(labels.suggested_playback_speed, language, { inline: true }))
          const speeds = suggested_playback_speed.locator(':scope > .speed')
          await expect(speeds).toHaveText(material.custom.suggested_playback_speed.map(speed => `${speed}×`))
          expect(await speeds.evaluateAll(elements => elements.map(element => element.getAttribute('value')))).toEqual(material.custom.suggested_playback_speed.map(speed => `${speed}`))
        }
        if (material.custom.URL !== undefined) {
          const URL = custom_div.locator('.URL')
          await expect(URL.locator(':scope > .label')).toHaveText(i18n.format_field_label(labels.URL, language))
          await check_links(URL, material.custom.URL)
        }
        if (material.custom.free_material !== undefined) {
          const free_material = material.custom.free_material
          const rendered_free_material = custom_div.locator('.free_material')
          await expect(rendered_free_material.locator(':scope > .label')).toHaveText(i18n.format_field_label(labels.free_material[i18n.self_label], language))
          if (Array.isArray(free_material)) { await check_links(rendered_free_material, free_material) }
          else {
            const groups = Object.entries(free_material)
            await expect(rendered_free_material.getByRole('term')).toHaveText(groups.map(([ name ]) => labels.free_material[name] ?? name))
            await expect(rendered_free_material.getByRole('definition')).toHaveCount(groups.length)
            await check_links(rendered_free_material, groups.flatMap(([ , links ]) => links))
          }
        }
      }
    }
  }
}

/**
 * @author AndyBRoswell
 * @AI_usage `{"model": "GPT-5.6 Terra Max", "client": "Codex CLI", "role": "Software"}`
 */
export async function check_cites(main: Locator) {
  const Cite_locators = await main.locator('.Cite').all()
  for (const locator of Cite_locators) {
    const cite_links = await locator.locator('.Citation > .reference > .number').all()
    expect(cite_links.length).toBeGreaterThan(0)
    for (const link of cite_links) {
      const index = await link.innerText()
      expect(index).toMatch(/^\d+$/)
      const target_ID = `reference-${index}`
      await expect(link).toHaveAttribute('href', `#${target_ID}`)
      await expect(main.locator(`.Bibliography > .entry.CSL[id="${target_ID}"]`)).toHaveCount(1)
    }
  }
}
