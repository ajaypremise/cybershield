export const businessServices = [
  {
    "slug": "website-development",
    "title": "Website development",
    "desc": "Build or redesign a business website around your customers, services and enquiries.",
    "items": [
      "Responsive business websites",
      "Landing pages and enquiry forms",
      "Content and search-friendly structure"
    ],
    "deliver": [
      "Agree on site pages, content and design preferences.",
      "Build responsive pages and connect enquiry forms.",
      "Review on desktop and mobile before handover."
    ],
    "faq": [
      [
        "Can you redesign an existing website?",
        "Yes. We can review the current website, hosting and content, then quote for improvements or a rebuild."
      ],
      [
        "Is hosting included?",
        "Hosting, domain and maintenance requirements are specified in your quote. Existing subscriptions may remain with your provider."
      ]
    ]
  },
  {
    "slug": "website-maintenance",
    "title": "Website maintenance",
    "desc": "Keep your business website running and up to date, with planned changes and ongoing care.",
    "items": [
      "Content and layout updates",
      "Software updates and backup planning",
      "Website performance checks"
    ],
    "deliver": [
      "Review the current platform and access arrangements.",
      "Agree on update, backup and maintenance responsibilities.",
      "Document the changes and any follow-up actions."
    ],
    "faq": [
      [
        "Can I request a one-off update?",
        "Yes. We can quote for individual changes or a planned maintenance arrangement."
      ],
      [
        "Do you guarantee uptime?",
        "No. Availability depends on hosting, software and other providers. Any monitoring and response obligations are agreed separately."
      ]
    ]
  },
  {
    "slug": "business-email",
    "title": "Business email & domains",
    "desc": "Set up and organise company email, domains and collaboration tools for your team.",
    "items": [
      "Business mailbox configuration",
      "Domain and DNS planning",
      "Email migration and access setup"
    ],
    "deliver": [
      "Confirm your domain, number of users and email provider.",
      "Plan mailbox configuration or migration and required authorisations.",
      "Review email access and document the settings."
    ],
    "faq": [
      [
        "Can we keep our current domain?",
        "Usually, yes, subject to access and provider requirements. We will review your setup first."
      ],
      [
        "Are mailbox licenses included?",
        "Licences and recurring provider costs are identified separately in the quote."
      ]
    ]
  },
  {
    "slug": "business-it",
    "title": "Business IT services",
    "desc": "Practical IT projects for workplaces, including employee equipment and office technology.",
    "items": [
      "New workstation deployment",
      "Office printer and shared-device installation",
      "Business software configuration"
    ],
    "deliver": [
      "Assess the workplace requirements and number of users.",
      "Agree on equipment, software and the installation plan.",
      "Configure the agreed systems and document handover."
    ],
    "faq": [
      [
        "Can you equip a new office?",
        "Yes. Tell us the number of staff, devices and expected workflows so we can scope the project."
      ],
      [
        "Do you supply equipment?",
        "Printers, laptops, routers and monitors can be quoted separately, subject to stock and delivery."
      ]
    ]
  },
  {
    "slug": "office-networking",
    "title": "Office networking",
    "desc": "Plan reliable connectivity for your workplace, from shared devices to office Wi-Fi.",
    "items": [
      "Office Wi-Fi and network planning",
      "Router and access-point configuration",
      "Guest network and device connectivity"
    ],
    "deliver": [
      "Review the workspace, existing equipment and connectivity needs.",
      "Agree on the proposed network layout and equipment.",
      "Set up the agreed configuration and review connectivity."
    ],
    "faq": [
      [
        "Can you work with our existing internet provider?",
        "Yes, subject to access and compatibility. Internet subscriptions and outages remain with your provider."
      ],
      [
        "Is on-site work available?",
        "Tell us your location and requirements. We confirm availability and any travel costs before you commit."
      ]
    ]
  },
  {
    "slug": "business-cybersecurity",
    "title": "Business cybersecurity",
    "desc": "Review practical security measures for your organisation and reduce avoidable risks.",
    "items": [
      "Account and access configuration",
      "Device security and update planning",
      "Backup and security awareness guidance"
    ],
    "deliver": [
      "Discuss your systems, staff access and existing security measures.",
      "Prioritise improvements and agree on the scope.",
      "Document recommended changes and responsibilities."
    ],
    "faq": [
      [
        "Is this an audit or certification?",
        "No certification is implied. Any formal audit or specific compliance work needs a separately agreed scope."
      ],
      [
        "Can you guarantee protection?",
        "No security provider can guarantee that every incident will be avoided. We agree on specific practical measures and limitations."
      ]
    ]
  }
];
export function businessService(slug:string){return businessServices.find(service=>service.slug===slug);}
