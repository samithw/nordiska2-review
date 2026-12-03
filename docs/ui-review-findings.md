# Nordiska Solutions UI review findings

Reviewed `codex/services-enquiry-update` (`923df0d`) against `main` (`1eabc65`) and the [published review preview](https://samithw.github.io/nordiska2-review/preview/). The review covered all 10 branch commits and checked all 14 site pages at desktop and mobile widths on the existing local server. The findings below describe the reviewed versions. The [design standards](design-standards.md) remain the reference for approved patterns.

## Verified UI issues

| Issue | What was observed | Suggested fix |
| --- | --- | --- |
| Double underline on the fullscreen menu’s featured link | In the **What We Do** menu, keyboard focus on **Explore market entry** shows both the original bottom rule and a close underline under the text and arrow. This conflicts with the approved single-underline treatment. | Give the featured action the same label-only underline treatment as the menu links. Keep the keyboard focus outline and the approved row dividers. See [Menu.astro](../src/components/main/Menu.astro). |
| Active navigation strokes crowd the next label | At 961px, the **What We Do** strokes leave only 4px before **Industries We Serve**. Wider desktop widths have more room. | Allow more room for the strokes in the compact desktop header and verify the spacing near the breakpoint. See [Header.astro](../src/components/main/Header.astro). |
| Long selected values are clipped on mobile | At 390px, the selected **Service requirement** is cut off mid-word inside the dropdown. A wrapped line below displays the complete value. The blue focus outline and selected fill worked in both the inline form and lightbox. | Check whether shorter option labels can preserve their meaning and fit within the field. Keep the full value readable on narrow screens. See [EnquiryForm.astro](../src/components/main/EnquiryForm.astro). |
| Phone and WhatsApp are hard to distinguish visually | The Contact page, footer and enquiry lightbox show the same number for both actions. Icons distinguish the two visually, and the WhatsApp link has a descriptive screen-reader label. | Add a visible channel label such as **WhatsApp** so visitors can tell which action they are choosing. See [GlobalContact.astro](../src/components/main/GlobalContact.astro). |

## Design choices and suggestions

| Design choice | Assessment | Suggestion |
| --- | --- | --- |
| Filled enquiry arrows on Locations | The local country actions use larger, bolder text, an always-visible underline and a solid blue arrow circle. The published review preview uses 14px text and an outlined circle at rest. With an action repeated for every country, the local treatment gives each link the visual weight of a primary button and competes with the country heading. | Restore the quieter outlined-arrow treatment from the published review preview. This is the strongest design recommendation from the review. See [locations-network.css](../src/styles/main/locations-network.css). |
| Single-column mobile footer | Stacking every link group is readable and consistent with Nordiska’s visual style, but makes the footer feel long. On Contact at 390px, the footer directory measured about 110px taller than `main`, with the additional contact links also contributing. The published review preview already uses this layout. | Consider keeping the contact block full-width and placing the shorter link groups in two columns where space allows. See [Footer.astro](../src/components/main/Footer.astro). |

## Changes that fit the design

The desktop orbit, mobile carousel, Services Journey, Exploring Other Services, Industries Explorer, linked Locations map and enquiry lightbox follow the established Nordiska patterns. The review found no section that needs a redesign.
