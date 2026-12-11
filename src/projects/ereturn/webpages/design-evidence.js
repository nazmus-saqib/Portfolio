// Historical artifacts and retrospective explanations remain distinguished in the presentation.
export const ereturnExpansion = {
  "needs": {
    "intro": "Taxpayers needed to verify their phone number, find the right forms, save their work, and prepare a full return. They could submit online or use another route.",
    "stories": [
      {
        "role": "NID-based self-registration",
        "need": "Use a phone number registered under my own NID",
        "soThat": "I can pass the ownership check before OTP.",
        "basis": "Project requirement confirmed by the designer; original registration flows"
      },
      {
        "role": "Required forms only",
        "need": "Use income-source checkboxes to include required forms and exclude extras",
      "soThat": "I can skip forms I don’t need.",
        "basis": "Designer-confirmed requirement; context questions and category-specific forms"
      },
      {
        "role": "Preparing without online submission",
        "need": "Save my inputs manually and obtain a completed copy through Print",
        "soThat": "Return preparation remains useful when I choose another submission route.",
        "basis": "Project requirement confirmed by the designer"
      },
      {
        "role": "One digital return",
        "need": "Find forms within five filing sections",
        "soThat": "Different paper forms share a clear structure.",
        "basis": "Designer-confirmed rationale and navigation screenshot"
      }
    ]
  },
  "requirements": [
    {
      "need": "Verify phone ownership under the same NID",
      "evidence": "The designer confirmed that NID-based self-registration required a phone registered under the taxpayer’s NID. The original flows showed the matching check.",
      "response": "The design used NID-linked mobile verification and showed a mismatch message when users could not continue."
    },
    {
      "need": "Show required forms only",
      "evidence": "The designer confirmed that users should fill required forms and skip additional or non-applicable forms.",
      "response": "The design used income-source checkboxes to show applicable forms and hide unnecessary ones."
    },
    {
      "need": "Prepare without online submission",
      "evidence": "The designer confirmed that users needed to prepare a full return file even when they chose to submit another way.",
      "response": "Taxpayers had a Save Draft button because there was no autosave. Print let them get a copy of the completed return without submitting online."
    },
    {
      "need": "Organize paper forms into five navigation sections",
      "evidence": "The prototype organized forms under Income, Rebate, Expenditure, Assets & Liabilities, and Tax & Payment.",
      "response": "The design put related forms under five filing sections and kept Home and Return View separate."
    },
    {
      "need": "Connect the office handoff",
      "evidence": "Journeys 3 and 3.1 connected a token with Tax Circle review.",
      "response": "The design showed what the taxpayer needed to bring, who reviewed it, and how to access the account afterward."
    },
    {
      "need": "Clarify amount types",
      "evidence": "Schedules distinguished entered, exempted, and taxable amounts.",
      "response": "The design labelled each amount and showed where it appeared in the summary."
    },
    {
      "need": "Make manual saving explicit",
      "evidence": "The designer confirmed there was no autosave. The form screens included a Save Draft button.",
      "response": "The design gave users separate actions to save inputs and continue."
    }
  ],
  "research": {
    "intro": "We started with the client’s requirements and worked through them as a team. The designer’s notes and prototype screens documented how we handled each problem.",
    "methods": [
      {
        "title": "Client requirements",
        "body": "Gathered requirements and clarified scope, challenges, and possible solutions.",
        "status": "Documented team activity"
      },
      {
        "title": "Design decisions and prototype evidence",
        "body": "The designer explained NID-linked verification, income-source filtering, manual Save Draft without autosave, Print, and five navigation sections.",
        "status": "Designer-confirmed rationale and supplied screenshots"
      },
      {
        "title": "Working documents",
        "body": "Reviewed Workflow.xlsx and NBR notes covering categories, schedules, dependencies, and summaries.",
        "status": "Historical requirements"
      },
      {
        "title": "Research and testing",
        "body": "I helped with research, wireframes, prototypes, and usability testing. The record did not include detailed test findings.",
        "status": "Recorded activity"
      },
      {
        "title": "Process artifacts",
        "body": "Connected registration flows, sketches, reference material, and the shared prototype.",
        "status": "Artifact review"
      }
    ],
    "findings": [
      {
        "title": "Explain the phone-ownership rule",
        "body": "The registration screen warned users when their phone was registered under a different NID.",
        "evidence": "Designer explanation and prototype image 1"
      },
      {
        "title": "Select income sources before showing forms",
        "body": "Checkboxes filtered the filing journey so users could skip unnecessary forms.",
        "evidence": "Designer explanation and prototype image 2"
      },
      {
        "title": "Saving and submission were separate decisions",
        "body": "There was no autosave, so taxpayers used Save Draft to keep their work. Print gave them a copy of the completed return without submitting online.",
        "evidence": "Designer explanation; Print in image 3 and Save Draft in images 2, 4, and 6"
      },
      {
        "title": "Five sections organized the digital forms",
        "body": "The forms sat under Income, Rebate, Expenditure, Assets & Liabilities, and Tax & Payment. Home and Return View had their own screens.",
        "evidence": "Designer explanation and prototype image 4"
      },
      {
        "title": "The office handoff needed a way to resume online",
        "body": "The token tied the online submission to the officer’s review. Account access continued after that review.",
        "evidence": "Journeys 3 and 3.1"
      },
      {
        "title": "Some requirements stayed open",
        "body": "Scope priorities, blanks, and TODOs marked decisions that needed clarification.",
        "evidence": "Working requirements notes"
      },
      {
        "title": "Progress actions served different tasks",
        "body": "Adding an item, saving work, and continuing served distinct tasks.",
        "evidence": "Notebook studies and prototype"
      }
    ]
  },
  "challenges": [
    {
      "title": "Verify phone ownership",
      "detail": "NID-based self-registration needed a phone number registered under the taxpayer’s own NID.",
      "response": "I limited NID-based self-registration to a phone registered under the taxpayer’s own NID, with a clear mismatch message to guide correction.",
      "pictures": [
        {
          "image": "/projects/ereturn/images/prototype-solution-1.webp",
          "fullSize": "/projects/ereturn/images/prototype-solution-1.png",
          "title": "Verify phone ownership",
          "alt": "Original registration screen showing the NID-linked phone mismatch message",
          "caption": "The registration screen explained why a phone registered under a different NID could not be used.",
          "basis": "Original prototype"
        }
      ]
    },
    {
      "title": "Filter forms by income source",
      "detail": "Taxpayers should complete only the forms relevant to their income.",
      "response": "I used income-source checkboxes to show taxpayers only the forms they needed.",
      "pictures": [
        {
          "image": "/projects/ereturn/images/prototype-solution-2.webp",
          "fullSize": "/projects/ereturn/images/prototype-solution-2.png",
          "title": "Filter forms by income source",
          "alt": "Assessment screen with income-source checkboxes that determine relevant forms",
          "caption": "Income-source checkboxes identified the forms relevant to the taxpayer.",
          "basis": "Privacy-edited prototype screenshot"
        }
      ]
    },
    {
      "title": "Save progress and prepare without online submission",
      "detail": "Users needed a full return file without mandatory online submission, and the system had no autosave.",
      "response": "Because there was no autosave, I added Save Draft so taxpayers could save their work whenever they needed. They could use Print to download or print the completed return without submitting online.",
      "pictures": [
        {
          "image": "/projects/ereturn/images/prototype-solution-3.webp",
          "fullSize": "/projects/ereturn/images/prototype-solution-3.png",
          "title": "Prepare a return without submitting online",
          "alt": "Return View with a Print button and personal taxpayer details hidden",
          "caption": "Return View included Print, while the form-entry screens included Save Draft.",
          "basis": "Privacy-edited prototype screenshot"
        }
      ]
    },
    {
      "title": "Organize forms into five sections",
      "detail": "Different paper forms needed a consistent digital structure.",
      "response": "I grouped forms into Income, Rebate, Expenditure, Assets & Liabilities, and Tax & Payment, giving users a consistent way to find forms and review their information.",
      "pictures": [
        {
          "image": "/projects/ereturn/images/prototype-solution-4.webp",
          "fullSize": "/projects/ereturn/images/prototype-solution-4.png",
          "title": "Find forms within five sections",
          "alt": "Income Details screen with five filing-section links and grouped income forms",
          "caption": "Income, Rebate, Expenditure, Assets & Liabilities, and Tax & Payment organized the forms.",
          "basis": "Privacy-edited prototype screenshot"
        }
      ]
    }
  ],
  "personasIntro": "These reconstructed personas captured what taxpayers might have needed at different points. The same person could face more than one of these situations.",
  "personas": [
    {
      "role": "The taxpayer preparing a full return file",
      "goal": "Save inputs and prepare a complete return without mandatory online submission.",
      "context": "Relevant forms, manual saving, and a completed return copy.",
      "story": "A taxpayer wanted a completed return without submitting it online. They needed relevant forms, Save Draft to preserve inputs manually, and Print to obtain the completed copy.",
      "userStory": "As a taxpayer, I need to save my work and obtain my completed return without being forced to submit online.",
      "needs": [
        "Income-source filtering to exclude extra forms",
        "Explicit Save Draft; no autosave",
        "Print or download a completed copy"
      ],
      "frictions": [
        "Completing irrelevant forms or being forced into online submission."
      ],
      "designResponse": "Taxpayers could choose the forms they needed, save their work, and print a completed copy without submitting online.",
      "basis": "Scenario reconstructed from the designer’s rationale and original prototype screens."
    },
    {
      "role": "The taxpayer facing a mobile-record mismatch",
      "goal": "Register with a phone number registered under the same NID.",
      "context": "The phone’s registered NID did not match the taxpayer’s NID.",
      "story": "A taxpayer’s phone ownership did not match their NID during self-registration. They needed to understand the rule and provide a phone number registered under the same NID.",
      "userStory": "As a taxpayer facing an NID–phone mismatch, I need clear correction guidance before I can continue to OTP.",
      "needs": [
        "Understand the NID–phone ownership rule",
        "Provide a number registered under the same NID",
        "Pass the ownership check before OTP"
      ],
      "frictions": [
        "A message that does not explain the issue or next action."
      ],
      "designResponse": "Journey 2 showed how taxpayers could correct the number and continue once the ownership check passed.",
      "basis": "Scenario reconstructed from designer-confirmed registration requirements and Journey 2."
    },
    {
      "role": "The taxpayer needing Tax Circle verification",
      "goal": "Complete verification and reach account access.",
      "context": "The online information carried through to the Tax Circle review.",
      "story": "A taxpayer followed the separately mapped non-NID Tax Circle route. They needed to know how to prepare for officer review and how to resume account access afterward.",
      "userStory": "As a taxpayer needing office verification, I need a clear token handoff to complete the next stage.",
      "needs": [
        "Preparation for the office stage",
        "Token and responsible-actor guidance",
        "Account-access continuation"
      ],
      "frictions": [
        "Mistaking token receipt for completed activation."
      ],
      "designResponse": "Journeys 3 and 3.1 connected the form, token, officer review, and subsequent access.",
      "basis": "Reconstructed from Journeys 3 and 3.1."
    }
  ],
  "registrationJourneys": {
    "intro": "Choose a scenario to see how the design handled each step.",
    "note": "The team mapped these routes during the project. Current integrations, eligibility, and security are outside this case study.",
    "routes": [
      {
        "label": "Information matches",
        "title": "Continue with OTP",
        "summary": "NID-based self-registration required a phone registered under the taxpayer’s own NID.",
        "steps": [
          {
            "title": "Enter registration details",
            "actor": "Taxpayer",
            "body": "Mobile number, eTIN, and CAPTCHA."
          },
          {
            "title": "Match NID and phone ownership",
            "actor": "Planned service check",
            "body": "The planned service check verified that the phone was registered under the taxpayer’s NID before continuing."
          },
          {
            "title": "Verify OTP",
            "actor": "Service and taxpayer",
            "body": "The service sent a verification code for the taxpayer to enter."
          },
          {
            "title": "Set a password",
            "actor": "Taxpayer",
            "body": "The taxpayer created and confirmed a password before reaching the dashboard."
          }
        ],
        "outcome": "After the ownership check and OTP, password setup led to the dashboard.",
        "basis": "Original Journey 1",
        "pictures": [
          {
            "image": "/projects/ereturn/images/registration-matched-original.webp",
            "title": "Original registration flow: information matches",
            "alt": "Original Miro registration flow mapping mobile and eTIN input, verification, OTP, password setup, and dashboard",
            "caption": "Journey 1: matched information, OTP, password setup, and dashboard.",
            "basis": "Original historical artifact"
          }
        ]
      },
      {
        "label": "Mobile mismatch",
        "title": "Correct a mobile mismatch",
        "summary": "A phone registered under a different NID could not continue on this self-registration route.",
        "steps": [
          {
            "title": "Identify the mismatch",
            "actor": "Planned service check",
            "body": "The phone’s registered NID did not match the taxpayer’s NID."
          },
          {
            "title": "Correct the information",
            "actor": "Taxpayer",
            "body": "The taxpayer supplied a phone number registered under their own NID."
          },
          {
            "title": "Check the matching outcome",
            "actor": "Planned service check",
            "body": "The planned flow continued to OTP after a match and kept the correction instructions on screen after a mismatch."
          }
        ],
        "outcome": "The replacement number had to be active and registered under the taxpayer’s NID.",
        "basis": "Original Journey 2",
        "pictures": [
          {
            "image": "/projects/ereturn/images/registration-mismatch-original.webp",
            "title": "Original registration flow: mobile mismatch",
            "alt": "Original Miro registration flow with another-mobile-number correction and matching continuation",
            "caption": "Journey 2: correction and matching continuation.",
            "basis": "Original historical artifact"
          }
        ]
      },
      {
        "label": "Tax Circle handoff",
        "title": "Continue through officer review",
        "summary": "The original plans mapped non-NID cases through a separate Tax Circle verification route.",
        "steps": [
          {
            "title": "Complete the form",
            "actor": "Taxpayer",
            "body": "The taxpayer provided additional information and an active mobile number."
          },
          {
            "title": "Receive the token",
            "actor": "Digital service",
            "body": "The service explained how to prepare for the office stage."
          },
          {
            "title": "Show the token",
            "actor": "Taxpayer",
            "body": "The taxpayer continued the handoff at the Tax Circle."
          },
          {
            "title": "Review the information",
            "actor": "DCT / reviewing officer",
            "body": "The reviewing officer checked the submitted information."
          },
          {
            "title": "Resume account access",
            "actor": "Service and taxpayer",
            "body": "The flow included temporary login and password setup."
          }
        ],
        "outcome": "The taxpayer took the token to the Tax Circle. Account access continued after the officer verified the information.",
        "basis": "Original Journeys 3 and 3.1",
        "pictures": [
          {
            "image": "/projects/ereturn/images/registration-non-nid-original.webp",
            "title": "Original registration flow: non-NID route",
            "alt": "Original Miro non-NID registration flow with additional form, token, and office-verification handoff",
            "caption": "Journey 3: additional form, token, and Tax Circle handoff.",
            "basis": "Original historical artifact"
          },
          {
            "image": "/projects/ereturn/images/registration-circle-original.webp",
            "title": "Original continuation: Tax Circle verification",
            "alt": "Original Miro continuation showing token presentation, officer review, and account-access steps",
            "caption": "Journey 3.1: officer verification and account-access continuation.",
            "basis": "Original historical artifact"
          }
        ]
      }
    ]
  },
  "process": [
    {
      "stage": "Understand",
      "activity": "We confirmed access rules, income-source filtering, manual saving, and return-preparation needs with the client.",
      "output": "Clear project requirements and scope.",
      "basis": "Recorded activity and requirements"
    },
    {
      "stage": "Define",
      "activity": "We mapped verification, income-source filtering, manual saving, and return preparation as separate steps from submission.",
      "output": "Five sections that guided taxpayers to the forms they needed.",
      "basis": "Retrospective structure from artifacts"
    },
    {
      "stage": "Explore",
      "activity": "We developed checkbox filtering and separate Save Draft and Print actions.",
      "output": "Sketches, access flows, and a five-section structure.",
      "basis": "Original supplied material"
    },
    {
      "stage": "Prototype",
      "activity": "We turned those decisions into screens for registration, assessment, form entry, and Return View.",
      "output": "Prototype screens linking the four challenges to their responses.",
      "basis": "Original team design artifact"
    },
    {
      "stage": "Review",
      "activity": "I contributed to usability testing.",
      "output": "The proposed checks linked tasks to design decisions.",
      "basis": "Activity recorded; detailed results unavailable"
    },
    {
      "stage": "Deliver",
      "activity": "We demonstrated and delivered the design.",
      "output": "Client demonstration before the deadline.",
      "basis": "Recorded outcome"
    }
  ],
  "sketches": {
    "intro": "The design explored where people would find forms, how fields were grouped, and how users could add another entry, save, or continue.",
    "reconstructionNote": "Displayed studies are portfolio reconstructions based on the preserved design scope.",
    "variant": "filing",
    "pictures": [
      {
        "image": "/projects/ereturn/images/sketch-return-review.webp",
        "fullSize": "/projects/ereturn/images/sketch-return-review.png",
        "title": "Supporting sections and review",
        "alt": "Blue-ballpoint notebook study of supporting financial sections, return summaries, tax and payment information",
        "caption": "The layout connected supporting sections to the return and payment overview.",
        "basis": "Generated reconstruction"
      },
      {
        "image": "/projects/ereturn/images/sketch-access-income.webp",
        "fullSize": "/projects/ereturn/images/sketch-access-income.png",
        "title": "Access and income",
        "alt": "Blue-ballpoint notebook study of registration, recovery, assessment context and repeatable income entry",
        "caption": "Registration, recovery, assessment context, and repeatable income entries.",
        "basis": "Generated reconstruction"
      },
      {
        "image": "/projects/ereturn/images/sketch-access-context.webp",
        "fullSize": "/projects/ereturn/images/sketch-access-context.png",
        "title": "Access, context, and review",
        "alt": "Blue-ballpoint notebook layout study of access, financial entry, progress controls and return review",
        "caption": "Layout exploration; see the original registration diagrams for verification routes.",
        "basis": "Generated reconstruction"
      }
    ],
    "annotations": [
      {
        "title": "Group the work",
        "body": "Each form had a place in the section structure."
      },
      {
        "title": "Focus the entry area",
        "body": "The layout grouped fields and separated adding from continuing."
      },
      {
        "title": "Connect entry with review",
        "body": "The layout linked detailed input to the overall return."
      }
    ]
  },
  "wireframe": {
    "intro": "The layout mapped how taxpayers could find a form, complete it, and review the return.",
    "reconstructionNote": "Portfolio reconstruction, not an archived wireframe.",
    "variant": "filing",
    "annotations": [
      {
        "title": "Section context",
        "body": "Each form gave taxpayers a clear task."
      },
      {
        "title": "A consistent working area",
        "body": "The layout kept relevant fields and actions together."
      },
      {
        "title": "A connected review",
        "body": "The summary brought the details together."
      }
    ]
  },
  "sitemap": {
    "intro": "Explore access, income-source filtering, five filing sections, and Return View.",
    "note": "Five filing sections sat alongside separate entry and review destinations. Tax Circle verification remained an external handoff.",
    "nodes": [
      {
        "label": "eTax Services",
        "children": [
          {
            "label": "eReturn",
            "children": [
              {
                "label": "Access",
                "children": [
                  {
                    "label": "Registration inputs"
                  },
                  {
                    "label": "Verification routes"
                  },
                  {
                    "label": "OTP and password setup"
                  },
                  {
                    "label": "Login and recovery"
                  }
                ],
                "description": "Registration and continuation before financial entry."
              },
              {
                "label": "Home",
                "description": "A separate starting destination outside the five filing sections."
              },
              {
                "label": "Filing context",
                "children": [
                  {
                    "label": "Assessment context"
                  },
                  {
                    "label": "Income context"
                  },
                  {
                    "label": "Additional questions"
                  },
                  {
                    "label": "Income-source checkboxes",
                    "description": "Select applicable income sources to filter forms and exclude unnecessary ones."
                  }
                ],
                "description": "Income-source selection identified the relevant forms."
              },
              {
                "label": "Financial information",
                "children": [
                  {
                    "label": "Income",
                    "description": "Relevant income forms, repeated entries, and manual Save Draft."
                  },
                  {
                    "label": "Rebate",
                    "description": "Relevant rebate forms."
                  },
                  {
                    "label": "Expenditure",
                    "description": "Relevant expenditure forms."
                  },
                  {
                    "label": "Assets & Liabilities",
                    "description": "Relevant asset and liability forms."
                  },
                  {
                    "label": "Tax & Payment",
                    "description": "Tax computation, payment information, and the separate submission action."
                  }
                ],
                "description": "Five sections contained the digital forms. Taxpayers used Save Draft to save their work."
              },
              {
                "label": "Review",
                "children": [
                  {
                    "label": "Return View",
                    "description": "Review the completed return."
                  },
                  {
                    "label": "Print completed return",
                    "description": "Obtain a completed copy for download or printing without mandatory online submission."
                  }
                ],
                "description": "Taxpayers could use Return View and Print to get a copy of the completed return without submitting online."
              }
            ]
          }
        ]
      },
      {
        "label": "Tax Circle / DCT verification",
        "external": true,
        "description": "Officer-led verification connected to the non-NID route."
      }
    ]
  },
  "inspiration": {
    "showIllustrations": false,
    "intro": "Original references: Excel’s structured workspace and Google’s focused starting point.",
    "note": "These principles are retrospective interpretations of the supplied board.",
    "cards": [
      {
        "title": "Excel: organize information",
        "principle": "Use predictable labels and groups.",
        "application": "Apply recognizable sections and consistent entry patterns."
      },
      {
        "title": "Google: focus the next action",
        "principle": "Make the starting point clear.",
        "application": "Give the immediate action a clear visual hierarchy."
      }
    ]
  },
  "planningArtifacts": {
    "intro": "Original requirements notes and registration overview. Private workbook values remain unpublished.",
    "pictures": [
      {
        "image": "/projects/ereturn/images/requirements-income-notes-original.webp",
        "title": "Income requirements notes",
        "alt": "First page of historical NBR requirements notes listing income categories and variations",
        "caption": "Historical working requirements; not current tax guidance.",
        "basis": "Original historical artifact"
      },
      {
        "image": "/projects/ereturn/images/registration-overview-original.webp",
        "title": "Combined registration overview",
        "alt": "Original Miro overview combining matched information, mobile correction, and non-NID office verification",
        "caption": "The design mapped alternative routes into the service.",
        "basis": "Original historical artifact"
      }
    ]
  },
  "evaluation": {
    "intro": "The persona stories informed these suggested checks for future testing.",
    "tasks": [
      {
        "title": "Check NID–phone ownership",
        "body": "Explain why a phone registered under a different NID cannot continue to OTP, then identify the correction action."
      },
      {
        "title": "Complete only required forms",
        "body": "Select income-source checkboxes and explain which forms are included or excluded."
      },
      {
        "title": "Save and obtain a return without submitting online",
        "body": "Identify Save Draft as the manual saving action, explain the lack of autosave, and locate Print without choosing Submit Return."
      },
      {
        "title": "Navigate the five sections",
        "body": "Find forms within Income, Rebate, Expenditure, Assets & Liabilities, and Tax & Payment, then locate Return View."
      },
      {
        "title": "Explain the Tax Circle handoff",
        "body": "Explain the separate online steps, token, officer review, and account continuation."
      }
    ]
  },
  "challengesNote": "I addressed four design challenges and showed the decisions in the prototype."
};
