// Historical artifacts and retrospective explanations remain distinguished in the presentation.
export const biwtaExpansion = {
  "needs": {
    "intro": "Passengers, agents, vessel authorities, and owners needed different things from the same transport service.",
    "stories": [
      {
        "role": "Passenger",
        "need": "Choose the right journey and accommodation",
        "soThat": "I can buy, retrieve, and manage my ticket.",
        "source": "Passenger Portal and terminal findings · Portfolio.pdf"
      },
      {
        "role": "Ticketing agent",
        "need": "Book for a passenger and retrieve their purchase",
        "soThat": "I can print tickets and handle changes or cancellation.",
        "source": "Agent Portal · Portfolio.pdf"
      },
      {
        "role": "Vessel authority",
        "need": "Request a timetable and track BIWTA’s response",
        "soThat": "I can coordinate assigned times and berthing.",
        "source": "Vessel Authority Portal · Portfolio.pdf"
      },
      {
        "role": "Vessel owner",
        "need": "Review vessel sales and disbursements",
        "soThat": "I can understand performance and track money movements.",
        "source": "Vessel Owner Portal · Portfolio.pdf"
      }
    ]
  },
  "requirements": [
    {
      "need": "Four distinct portals",
      "evidence": "The requirements analysis identifies Passenger, Agent, Vessel Authority, and Vessel Owner.",
      "response": "I gave each group a portal with the information and actions they needed."
    },
    {
      "need": "Real vessel accommodation",
      "evidence": "The terminal study distinguishes deck admission, chairs, sofas, beds, and cabin options.",
      "response": "I used passenger quantity for deck admission and separate floor layouts for selectable places."
    },
    {
      "need": "Direct and assisted booking",
      "evidence": "Passengers bought their own tickets. Agents collected passenger details, booked the trip, and printed tickets.",
      "response": "I gave passengers a checkout and gave agents a separate way to record payments they received."
    },
    {
      "need": "Ticket follow-up",
      "evidence": "The project materials documented account history, ticket downloads, lookup, changes, and cancellation.",
      "response": "I kept previous bookings accessible and added the relevant follow-up actions."
    },
    {
      "need": "Track timetable requests",
      "evidence": "Vessel authorities submit expected times and receive assigned times and berthing information from BIWTA.",
      "response": "I put the request, its status, and BIWTA’s response together in the authority portal."
    },
    {
      "need": "Vessel sales and disbursements",
      "evidence": "Owners needed to review vessel lists, places sold, sales amounts, and disbursement history.",
      "response": "I connected service-level sales with balances, fund transfer, and transaction history."
    }
  ],
  "research": {
    "intro": "The software requirements called for four portals. I visited a launch terminal to see the vessel layouts and learn how people bought tickets in person.",
    "methods": [
      {
        "title": "Requirements review",
        "body": "Mapped the software requirements to the jobs each portal needed to support.",
        "status": "Documented in Portfolio.pdf"
      },
      {
        "title": "Desk research",
        "body": "I looked for local vessel layouts online and still had questions about how the spaces were used.",
        "status": "Documented in Portfolio.pdf"
      },
      {
        "title": "Terminal visit",
        "body": "Visited a launch terminal to understand accommodation arrangements and physical ticketing.",
        "status": "Documented field research"
      },
      {
        "title": "Design artifact review",
        "body": "Compared preserved portal screens to explain responsibilities and handoffs.",
        "status": "Retrospective review"
      }
    ],
    "findings": [
      {
        "title": "Deck admission covered entry without an assigned seat",
        "body": "At the terminal, I found that a ground-deck ticket covered admission without an assigned seat.",
        "evidence": "Portfolio.pdf · Research and Findings"
      },
      {
        "title": "Accommodation differed by floor",
        "body": "Floor 1 included chairs, sofas, and single or double beds with or without AC. Floor 2 included beds and VIP or Semi-VIP options. I observed these options during the terminal study.",
        "evidence": "Portfolio.pdf · Findings; original floor prototypes"
      },
      {
        "title": "Each role needed different tools",
        "body": "Passengers purchased tickets, agents assisted with bookings, vessel authorities requested schedules, and owners reviewed sales and disbursements.",
        "evidence": "Portfolio.pdf · Requirements Analysis and portal descriptions"
      },
      {
        "title": "Requested and assigned times needed separate fields",
        "body": "Vessel authorities submitted their expected times. BIWTA assigned the schedule and sent back the berthing details.",
        "evidence": "Portfolio.pdf · Vessel Authority; timetable prototypes"
      },
      {
        "title": "Booking support continued after checkout",
        "body": "Account history, ticket downloads, lookup, changes, and cancellation covered the work after purchase.",
        "evidence": "Portfolio.pdf · Passenger and Agent portals"
      }
    ]
  },
  "challenges": [
    {
      "title": "Understand an unfamiliar vessel layout",
      "detail": "Familiar bus or train seat patterns could not explain local launch accommodation, and a usable vessel plan was unavailable.",
      "response": "I visited the terminal, then distinguished deck admission from selectable chairs, sofas, beds, and cabin options.",
      "pictures": [
        {
          "image": "/projects/biwta/images/prototype-passenger-deck.webp",
          "fullSize": "/projects/biwta/images/prototype-passenger-deck.jpg",
          "title": "Deck admission, without assigned seats",
          "alt": "Deck admission, without assigned seats",
          "caption": "The deck-admission design used passenger quantity and trip review in place of a seat grid.",
          "basis": "Original prototype · Portfolio.pdf"
        }
      ]
    },
    {
      "title": "Keep direct and assisted sales distinct",
      "detail": "Passengers paid for their own trips. Agents entered passenger details and recorded the payments they received.",
      "response": "I designed role-specific booking actions, with fare review, ticket access, and lookup suited to each role.",
      "pictures": [
        {
          "image": "/projects/biwta/images/prototype-agent-montage.webp",
          "fullSize": "/projects/biwta/images/prototype-agent-montage.png",
          "title": "The assisted-booking workspace",
          "alt": "The assisted-booking workspace",
          "caption": "The assisted-booking design connected vessel search, passenger entry, fare review, profile management, and history lookup.",
          "basis": "Privacy-edited original prototype"
        }
      ]
    },
    {
      "title": "Make timetable handoffs traceable",
      "detail": "Expected journey times needed to stay separate from the timetable and berthing information assigned by BIWTA.",
      "response": "I made it possible to see the request number, status, submitted details, and assigned schedule together.",
      "pictures": [
        {
          "image": "/projects/biwta/images/prototype-authority-response.webp",
          "fullSize": "/projects/biwta/images/prototype-authority-response.jpg",
          "title": "Read the assigned timetable",
          "alt": "Read the assigned timetable",
          "caption": "The response included assigned arrival and departure times, berthing details, and approval status.",
          "basis": "Original prototype · Portfolio.pdf"
        }
      ]
    },
    {
      "title": "Connect capacity, sales, and disbursements",
      "detail": "Owners needed to review vessel sales and track payouts for a particular service.",
      "response": "I connected vessel search and accommodation-level sales with balances, fund transfer, and transaction history.",
      "pictures": [
        {
          "image": "/projects/biwta/images/prototype-owner-sales.webp",
          "fullSize": "/projects/biwta/images/prototype-owner-sales.jpg",
          "title": "Capacity and sales by category",
          "alt": "Capacity and sales by category",
          "caption": "Owners could compare total capacity, places sold, remaining availability, and sales by accommodation category.",
          "basis": "Original prototype · Portfolio.pdf"
        }
      ]
    }
  ],
  "personasIntro": "These four personas show how someone might use each portal. Names and stories are reconstructed from documented tasks and describe fictional people.",
  "personas": [
    {
      "role": "Farhana · Passenger",
      "story": "Farhana was planning a journey home. She wanted to compare departures and know whether she was buying deck admission, a chair, or a cabin before paying. After booking, she needed to find and download her ticket if her plans changed.",
      "userStory": "As a passenger, I need clear accommodation and fare choices so I can book the right journey and manage my ticket.",
      "goal": "Choose the right accommodation and keep the ticket accessible.",
      "context": "Direct booking through the Passenger Portal.",
      "needs": [
        "Route, date, accommodation, and fare comparison",
        "Passenger and payment review before purchase",
        "Ticket download, history, and cancellation"
      ],
      "frictions": [
        "Treating deck admission as an assigned seat.",
        "Losing access to a previous booking."
      ],
      "designResponse": "The design linked search and floor layouts to fare review, then kept ticket access and follow-up in the passenger account.",
      "basis": "Illustrative persona based on Portfolio.pdf: terminal findings and Passenger Portal."
    },
    {
      "role": "Rafiq · Ticketing agent",
      "story": "Rafiq helped a customer arrange a booking. He checked the journey, entered the passenger’s details, recorded payment, and printed the ticket. When the customer returned, he needed to find the booking by ticket number or mobile number.",
      "userStory": "As an agent, I need to book on a passenger’s behalf and retrieve the purchase quickly so I can handle changes and cancellation.",
      "goal": "Complete assisted bookings and resolve follow-up requests.",
      "context": "Assisted purchase through the Agent Portal.",
      "needs": [
        "Vessel search and passenger entry",
        "Received-payment and ticket-printing controls",
        "Lookup by ticket number or passenger mobile"
      ],
      "frictions": [
        "Confusing received payment with passenger checkout.",
        "Searching manually through previous purchases."
      ],
      "designResponse": "The agent portal supported assisted booking and direct ticket lookup, with separate actions for changes and cancellation.",
      "basis": "Illustrative persona based on Portfolio.pdf: Agent Portal, plus archived received-payment views."
    },
    {
      "role": "Nusrat · Vessel authority",
      "story": "Nusrat coordinated a vessel’s next service. She sent its route and expected arrival and departure times to BIWTA, then checked the request status. Before confirming operations, she needed to distinguish her requested times from the assigned timetable and berthing location.",
      "userStory": "As a vessel authority representative, I need to request a timetable and track BIWTA’s response so I can coordinate the vessel’s service.",
      "goal": "Obtain and track assigned timetable and berthing information.",
      "context": "Timetable requests through the Vessel Authority Portal.",
      "needs": [
        "Vessel, route, and expected-time entry",
        "Request list and visible status",
        "Assigned times, berthing time, and location"
      ],
      "frictions": [
        "Mistaking requested times for assigned times.",
        "Losing the connection between a request and its response."
      ],
      "designResponse": "The authority portal showed the request number, submitted details, status, and assigned timetable together.",
      "basis": "Illustrative persona based on Portfolio.pdf: Vessel Authority. BIWTA is the receiving authority."
    },
    {
      "role": "Mahmud · Vessel owner",
      "story": "Mahmud oversaw several vessels. He found a service, reviewed places sold and sales, then checked the available balance before requesting a disbursement. He returned to transaction history to see what had already been paid out.",
      "userStory": "As a vessel owner, I need vessel-level sales and disbursement information so I can review performance and track money movements.",
      "goal": "Review each vessel’s sales and track disbursements.",
      "context": "Fleet and account review through the Vessel Owner Portal.",
      "needs": [
        "Searchable vessel list and service details",
        "Sold places and sales amount by vessel",
        "Balance, disbursement action, and history"
      ],
      "frictions": [
        "Losing vessel context when comparing sales.",
        "Uncertainty about previous disbursements."
      ],
      "designResponse": "The owner portal connected vessel-level capacity and sales with account balances and disbursement history.",
      "basis": "Illustrative persona based on Portfolio.pdf: Vessel Owner and the original owner screens."
    }
  ],
  "process": [
    {
      "stage": "Understand",
      "activity": "I reviewed the software requirements, researched vessel layouts, and visited the terminal.",
      "output": "Four portal roles and a clearer picture of vessel layouts and in-person ticket sales.",
      "basis": "Documented in Portfolio.pdf"
    },
    {
      "stage": "Define",
      "activity": "I mapped each role’s tasks and clarified the accommodation choices.",
      "output": "Portal responsibilities, user needs, and task stories.",
      "basis": "Original scope; persona stories reconstructed for this case study"
    },
    {
      "stage": "Explore",
      "activity": "I sketched route and date search, vessel results, deck admission, and floor selection.",
      "output": "Early booking layouts.",
      "basis": "Original notebook studies; restyled reconstructions labeled"
    },
    {
      "stage": "Prototype",
      "activity": "I designed the four portals in Adobe XD.",
      "output": "Booking, follow-up, timetable tracking, and owner account views.",
      "basis": "Original design artifacts"
    },
    {
      "stage": "Review and deliver",
      "activity": "I demonstrated the prototype to the client and delivered the design.",
      "output": "Role-specific prototypes for client review.",
      "basis": "Documented delivery; detailed test results and production metrics unavailable"
    }
  ],
  "sketches": {
    "intro": "The early design explored search, accommodation, and ticket follow-up.",
    "variant": "booking",
    "pictures": [
      {
        "image": "/projects/biwta/images/sketch-search-matched.webp",
        "fullSize": "/projects/biwta/images/sketch-search-matched.png",
        "title": "Search and vessel results",
        "alt": "Restyled BIWTA notebook sketch showing route/date search and vessel results in blue handwriting",
        "caption": "Route and date search led to a vessel list with departure times, arrival times, and fares to compare.",
        "basis": "Style-matched reconstruction from original sketch"
      },
      {
        "image": "/projects/biwta/images/sketch-accommodation-matched.webp",
        "fullSize": "/projects/biwta/images/sketch-accommodation-matched.png",
        "title": "Deck and floor selection",
        "alt": "Restyled BIWTA notebook sketch showing deck admission and floor selection in blue handwriting",
        "caption": "The early design separated deck passenger quantity from the selectable floor layout. Route, time, and fare values are illustrative.",
        "basis": "Style-matched reconstruction from original sketch"
      },
      {
        "image": "/projects/biwta/images/sketch-booking-supplied.webp",
        "fullSize": "/projects/biwta/images/sketch-booking-supplied.png",
        "title": "Reconstructed: booking and follow-up",
        "alt": "User-supplied reconstructed BIWTA notebook study of booking and follow-up",
        "caption": "The design connected search, place selection, fare review, payment states, and ticket follow-up.",
        "basis": "Supplied generated reconstruction · BIWTA Sketches.zip"
      }
    ],
    "annotations": [
      {
        "title": "Start with the journey",
        "body": "Search started with a route and date."
      },
      {
        "title": "Show the choice in context",
        "body": "I separated deck admission from selectable floor accommodation."
      },
      {
        "title": "Pause before commitment",
        "body": "Passengers could review details and fare before paying."
      },
      {
        "title": "Leave room for follow-up",
        "body": "The flow gave changes and cancellation separate paths."
      }
    ]
  },
  "wireframe": {
    "intro": "The original prototype carried forward these early layout ideas.",
    "variant": "booking",
    "annotations": [
      {
        "title": "Journey context",
        "body": "The route and date stayed visible."
      },
      {
        "title": "Vessel and place choices",
        "body": "Vessel comparison led to layout selection."
      },
      {
        "title": "Passenger and fare review",
        "body": "Passenger and fare information appeared together."
      },
      {
        "title": "Ticket follow-up",
        "body": "Recovery, changes, and cancellation had separate paths."
      }
    ]
  },
  "sitemap": {
    "intro": "Choose a portal to see its responsibilities. BIWTA’s review was the receiving side of the timetable handoff.",
    "nodes": [
      {
        "label": "Passenger Portal",
        "children": [
          {
            "label": "Route/date search and vessel results"
          },
          {
            "label": "Deck admission or floor accommodation"
          },
          {
            "label": "Passenger, fare, and payment review"
          },
          {
            "label": "Profile and purchase history"
          },
          {
            "label": "Ticket download and cancellation"
          }
        ]
      },
      {
        "label": "Agent Portal",
        "children": [
          {
            "label": "Vessel search and assisted booking"
          },
          {
            "label": "Passenger details and received payment"
          },
          {
            "label": "Print ticket"
          },
          {
            "label": "Lookup by ticket number or passenger mobile"
          },
          {
            "label": "Change and cancel ticket"
          }
        ]
      },
      {
        "label": "Vessel Authority Portal",
        "children": [
          {
            "label": "Vessel, route, and expected times"
          },
          {
            "label": "Send request; track list and status"
          },
          {
            "label": "BIWTA timetable review",
            "external": true,
            "description": "BIWTA received and reviewed the request after the vessel authority submitted it."
          },
          {
            "label": "Assigned times and berthing information"
          }
        ]
      },
      {
        "label": "Vessel Owner Portal",
        "children": [
          {
            "label": "Vessel search and service list"
          },
          {
            "label": "Capacity, sold places, and sales amount"
          },
          {
            "label": "Balance and fund transfer"
          },
          {
            "label": "Disbursement transaction history"
          }
        ]
      }
    ],
    "note": "Reconstructed functional map based on the four portals documented in Portfolio.pdf; some branches represent actions or states."
  },
  "inspiration": {
    "intro": "Looking back, three ideas helped make the service easier to use.",
    "cards": [
      {
        "title": "Compare",
        "principle": "Bring decision information together.",
        "application": "Connect journey, selected place, and fare."
      },
      {
        "title": "Track",
        "principle": "Show which request it is and where it stands.",
        "application": "Trace timetable requests through review."
      },
      {
        "title": "Recover",
        "principle": "Explain the next action.",
        "application": "Include failure, changes, and cancellation."
      }
    ]
  },
  "planningArtifacts": {
    "intro": "The original planning diagram served as a general e-commerce reference. BIWTA’s payment policy was outside its scope.",
    "pictures": [
      {
        "image": "/projects/biwta/images/biwta-payment-flow.svg",
        "alt": "Original generic purchase and payment planning diagram supplied with the BIWTA materials",
        "title": "Original payment-planning reference",
        "caption": "Original purchase-flow reference. Cart and cash-on-delivery labels are not verified BIWTA features.",
        "basis": "Original supporting artifact"
      },
      {
        "image": "/projects/biwta/images/biwta-admin.webp",
        "title": "BIWTA review: the receiving side",
        "alt": "Original BIWTA administration timetable request list",
        "caption": "The admin view showed the requests that vessel authorities submitted and tracked through their own portal.",
        "basis": "Original Adobe XD preview"
      }
    ]
  }
};
