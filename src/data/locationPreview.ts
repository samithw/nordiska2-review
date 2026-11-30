// Editorial expansion of the client's nordiska-content.txt and existing Locations page.
// Country sections describe potential support, not verified local office capabilities.
import { locations } from './locations';

const locationDetails = [
 { slug:'finland', region:'Europe', title:'Nordic expertise. An international outlook.',
  paragraphs:[
   'Our Finnish base connects Nordic cleantech expertise with international business development. We work with technology providers to understand their strengths, define their commercial priorities and shape a practical approach to growth beyond their home market.',
   'Our experience spans cleantech, water, wastewater and process technologies. That combination of technical understanding and commercial perspective informs how we assess market fit, identify suitable partners and connect strategy with execution across our network.',
  ], focus:['International growth strategy','Technology positioning','Coordination across markets'],
  photo:'photo-1651955326932-b27ef2d51a61', caption:'Helsinki, Finland', alt:'Helsinki waterfront and cathedral', photographer:'Tony Yakovlenko', source:'https://unsplash.com/photos/vNunViVkakY',
 },
 { slug:'malaysia', region:'Southeast Asia', title:'Our first step beyond borders.',
  paragraphs:[
   'Malaysia holds a particular place in Nordiska’s story: our first overseas office was established here in 2017. This milestone strengthened our connection to Asia-Pacific markets and our ability to bring cleantech expertise closer to international commercial opportunities.',
   'For companies considering the region, the conversation starts with your technology, your target customers and the route to market. We can explore how market assessment, distributor and partner search, and support for local commercial activity fit together around your expansion priorities.',
  ], focus:['Asia-Pacific market development','Partner and channel development','From market plans to execution'],
  photo:'photo-1569878698933-667997e71b11', caption:'Kuala Lumpur, Malaysia', alt:'Petronas Twin Towers in Kuala Lumpur', photographer:'Alex Azabache', source:'https://unsplash.com/photos/kxEvTRN0dSk',
 },
 { slug:'india', region:'South Asia', title:'Find the right fit for your technology.',
  paragraphs:[
   'If India is part of your growth plans, start by defining where your technology can create value and which customers you want to reach. Our approach connects market entry planning with a closer understanding of application needs, commercial channels and potential project partners.',
   'We can discuss how to assess a target opportunity, identify relevant buyers and evaluate potential distributors, agents or engineering partners. The aim is to build a focused commercial route around your resources and priorities, with technical fit considered alongside business potential.',
  ], focus:['Market entry priorities','Customer and application fit','Potential commercial partners'],
  photo:'photo-1508196476590-9511757a5cbf', caption:'Agra, India', alt:'The Taj Mahal and reflecting pool in Agra', photographer:'AussieActive', source:'https://unsplash.com/photos/Thr_TUYPtAk',
 },
 { slug:'vietnam', region:'Southeast Asia', title:'Local understanding. Shared ambition.',
  paragraphs:[
   'For cleantech companies exploring Vietnam, a useful starting point is the relationship between your solution, its intended application and the people involved in buying decisions. We help frame that conversation around the market and partner requirements that matter to your business.',
   'Our wider Southeast Asian partner-development approach provides a basis for discussing distributors, agents, EPC contractors and project stakeholders. From evaluating a route to market to supporting partner activation, the scope can be shaped around where you are in your international growth journey.',
  ], focus:['Partner identification','Application-led conversations','Market activation planning'],
  photo:'photo-1771992797585-2fdcf801ca62', caption:'Hạ Long, Vietnam', alt:'Coastal city and limestone islands of Hạ Long', photographer:'Vivu Vietnam', source:'https://unsplash.com/photos/XngJzIpvQec',
 },
 { slug:'philippines', region:'Southeast Asia', title:'Relationships that move ideas forward.',
  paragraphs:[
   'Developing a market presence in the Philippines starts with understanding who needs your solution and how to reach them. We can explore customer requirements, potential channel relationships and the practical steps that connect your technical offer with a commercial opportunity.',
   'Finding a partner is only one part of that process. Nordiska’s broader offer also covers communication between technology providers and local teams, coordinated market activity and support for developing sales opportunities. Together, we can identify which elements are relevant to your plans for the Philippines.',
  ], focus:['Customer development','Channel relationships','Commercial coordination'],
  photo:'photo-1598258710957-db8614c2881e', caption:'Manila, Philippines', alt:'Manila skyline beneath a blue sky', photographer:'Alexes Gerard', source:'https://unsplash.com/photos/vL2h7xYiIlk',
 },
 { slug:'uae', region:'Middle East', title:'A connection to your next regional opportunity.',
  paragraphs:[
   'Our go-to-market support includes partner search in the UAE. We help technology companies consider suitable distributors, agents, EPC contractors and strategic partners, with attention to capability, market reach and the potential for a lasting commercial relationship.',
   'For your Middle East plans, we can discuss market positioning, partner evaluation and the support needed to turn introductions into coordinated activity. Your technology, target applications and available resources guide the starting point and the scope of the work.',
  ], focus:['Strategic partner search','Channel evaluation','Regional growth planning'],
  photo:'photo-1745750434535-5943ef2fd31a', caption:'Dubai, United Arab Emirates', alt:'Dubai skyline with the Burj Khalifa', photographer:'Sirav Talwar', source:'https://unsplash.com/photos/lMo2HjtoUpM',
 },
 { slug:'austria', region:'Europe', title:'Connect your expertise with new opportunities.',
  paragraphs:[
   'For companies exploring Austria, the starting point is a clear view of your technology, target applications and commercial priorities. We can discuss how market assessment and partner development can support your next step.',
   'From identifying potential customers to evaluating distributors and engineering partners, the scope can be shaped around your resources and growth plans. Technical understanding and commercial perspective guide the conversation.',
  ], focus:['Market assessment','Partner development','Technology and application fit'],
  photo:'photo-1516550893923-42d28e5677af', caption:'Vienna, Austria', alt:'St. Stephen’s Cathedral above the rooftops of Vienna at golden hour', photographer:'Jacek Dylag', source:'https://unsplash.com/photos/5SjAaqqCCmY',
 },
 { slug:'netherlands', region:'Europe', title:'Build connections around your next market.',
  paragraphs:[
   'If The Netherlands is part of your international growth plans, we can explore how your technology fits the needs of potential customers and project partners. A focused market approach helps connect your technical strengths with a practical commercial direction.',
   'The conversation can cover market entry priorities, partner identification and support for developing commercial relationships. Together, we can define the right starting point for your team and your ambitions.',
  ], focus:['Market entry planning','Customer and partner relationships','Commercial development'],
  photo:'photo-1536880756060-98a6a140f0a7', caption:'Amsterdam, The Netherlands', alt:'Amsterdam canal lined with traditional Dutch buildings', photographer:'Eirik Skarstein', source:'https://unsplash.com/photos/Vgr-_65__lw',
 },
];

export const locationPreview = locations.map(location => ({
 ...locationDetails.find(detail => detail.slug === location.slug)!,
 ...location,
}));
