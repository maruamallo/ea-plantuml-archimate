export type MacroDoc = {
  name: string;
  signature?: string;
  summary: string;
  details?: string[];
  examples?: string[];
};

export const ARCHIMATE_DOCS_EN: Record<string, MacroDoc> = {
  Application_Collaboration: {
    name: "Application_Collaboration",
    signature: "Application_Collaboration(alias, label, nest=0)",
    summary: "ArchiMate macro (Application) to model the **Application Collaboration** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Application_Collaboration(alias, label)"
    ]
  },
  Application_Component: {
    name: "Application_Component",
    signature: "Application_Component(alias, label, nest=0)",
    summary: "ArchiMate macro (Application) to model the **Application Component** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Application_Component(alias, label)"
    ]
  },
  Application_DataObject: {
    name: "Application_DataObject",
    signature: "Application_DataObject(alias, label, nest=0)",
    summary: "ArchiMate macro (Application) to model the **Application DataObject** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Application_DataObject(alias, label)"
    ]
  },
  Application_Event: {
    name: "Application_Event",
    signature: "Application_Event(alias, label, nest=0)",
    summary: "ArchiMate macro (Application) to model the **Application Event** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Application_Event(alias, label)"
    ]
  },
  Application_Function: {
    name: "Application_Function",
    signature: "Application_Function(alias, label, nest=0)",
    summary: "ArchiMate macro (Application) to model the **Application Function** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Application_Function(alias, label)"
    ]
  },
  Application_Interaction: {
    name: "Application_Interaction",
    signature: "Application_Interaction(alias, label, nest=0)",
    summary: "ArchiMate macro (Application) to model the **Application Interaction** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Application_Interaction(alias, label)"
    ]
  },
  Application_Interface: {
    name: "Application_Interface",
    signature: "Application_Interface(alias, label, nest=0)",
    summary: "ArchiMate macro (Application) to model the **Application Interface** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Application_Interface(alias, label)"
    ]
  },
  Application_Process: {
    name: "Application_Process",
    signature: "Application_Process(alias, label, nest=0)",
    summary: "ArchiMate macro (Application) to model the **Application Process** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Application_Process(alias, label)"
    ]
  },
  Application_Service: {
    name: "Application_Service",
    signature: "Application_Service(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "ArchiMate macro (Application) to model the **Application Service** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Application_Service(alias, label)"
    ]
  },
  Boundary: {
    name: "Boundary",
    signature: "Boundary(e_alias, e_label, e_type)",
    summary: "Visual container to organize diagram layout. Does not change ArchiMate semantics.",
    details: [
      "Great for columns by layer, domains or platforms.",
      "Recommendation: use it as a visual frame, not as a business concept."
    ],
    examples: [
      "Boundary(e_alias, e_label)"
    ]
  },
  Business_Actor: {
    name: "Business_Actor",
    signature: "Business_Actor(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "ArchiMate macro (Business) to model the **Business Actor** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Business_Actor(alias, label)"
    ]
  },
  Business_Collaboration: {
    name: "Business_Collaboration",
    signature: "Business_Collaboration(alias, label, nest=0)",
    summary: "ArchiMate macro (Business) to model the **Business Collaboration** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Business_Collaboration(alias, label)"
    ]
  },
  Business_Contract: {
    name: "Business_Contract",
    signature: "Business_Contract(alias, label, nest=0)",
    summary: "ArchiMate macro (Business) to model the **Business Contract** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Business_Contract(alias, label)"
    ]
  },
  Business_Event: {
    name: "Business_Event",
    signature: "Business_Event(alias, label, nest=0)",
    summary: "ArchiMate macro (Business) to model the **Business Event** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Business_Event(alias, label)"
    ]
  },
  Business_Function: {
    name: "Business_Function",
    signature: "Business_Function(alias, label, nest=0)",
    summary: "ArchiMate macro (Business) to model the **Business Function** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Business_Function(alias, label)"
    ]
  },
  Business_Interaction: {
    name: "Business_Interaction",
    signature: "Business_Interaction(alias, label, nest=0)",
    summary: "ArchiMate macro (Business) to model the **Business Interaction** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Business_Interaction(alias, label)"
    ]
  },
  Business_Interface: {
    name: "Business_Interface",
    signature: "Business_Interface(alias, label, nest=0)",
    summary: "ArchiMate macro (Business) to model the **Business Interface** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Business_Interface(alias, label)"
    ]
  },
  Business_Location: {
    name: "Business_Location",
    signature: "Business_Location(alias, label, nest=0)",
    summary: "ArchiMate macro (Business) to model the **Business Location** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Business_Location(alias, label)"
    ]
  },
  Business_Object: {
    name: "Business_Object",
    signature: "Business_Object(alias, label, nest=0)",
    summary: "ArchiMate macro (Business) to model the **Business Object** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Business_Object(alias, label)"
    ]
  },
  Business_Process: {
    name: "Business_Process",
    signature: "Business_Process(alias, label, nest=0)",
    summary: "ArchiMate macro (Business) to model the **Business Process** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Business_Process(alias, label)"
    ]
  },
  Business_Product: {
    name: "Business_Product",
    signature: "Business_Product(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "ArchiMate macro (Business) to model the **Business Product** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Business_Product(alias, label)"
    ]
  },
  Business_Representation: {
    name: "Business_Representation",
    signature: "Business_Representation(alias, label, nest=0)",
    summary: "ArchiMate macro (Business) to model the **Business Representation** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Business_Representation(alias, label)"
    ]
  },
  Business_Role: {
    name: "Business_Role",
    signature: "Business_Role(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "ArchiMate macro (Business) to model the **Business Role** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Business_Role(alias, label)"
    ]
  },
  Business_Service: {
    name: "Business_Service",
    signature: "Business_Service(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "ArchiMate macro (Business) to model the **Business Service** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Business_Service(alias, label)"
    ]
  },
  Group: {
    name: "Group",
    signature: "Group(alias, label)",
    summary: "Visual container to organize diagram layout. Does not change ArchiMate semantics.",
    details: [
      "Great for columns by layer, domains or platforms.",
      "Recommendation: use it as a visual frame, not as a business concept."
    ],
    examples: [
      "Group(alias, label)"
    ]
  },
  Grouping: {
    name: "Grouping",
    signature: "Grouping(alias, label)",
    summary: "Visual container to organize diagram layout. Does not change ArchiMate semantics.",
    details: [
      "Great for columns by layer, domains or platforms.",
      "Recommendation: use it as a visual frame, not as a business concept."
    ],
    examples: [
      "Grouping(alias, label)"
    ]
  },
  Implementation_Deliverable: {
    name: "Implementation_Deliverable",
    signature: "Implementation_Deliverable(alias, label, nest=0)",
    summary: "ArchiMate macro (Implementation) to model the **Implementation Deliverable** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Implementation_Deliverable(alias, label)"
    ]
  },
  Implementation_Event: {
    name: "Implementation_Event",
    signature: "Implementation_Event(alias, label, nest=0)",
    summary: "ArchiMate macro (Implementation) to model the **Implementation Event** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Implementation_Event(alias, label)"
    ]
  },
  Implementation_Gap: {
    name: "Implementation_Gap",
    signature: "Implementation_Gap(alias, label, nest=0)",
    summary: "ArchiMate macro (Implementation) to model the **Implementation Gap** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Implementation_Gap(alias, label)"
    ]
  },
  Implementation_Plateau: {
    name: "Implementation_Plateau",
    signature: "Implementation_Plateau(alias, label, nest=0)",
    summary: "ArchiMate macro (Implementation) to model the **Implementation Plateau** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Implementation_Plateau(alias, label)"
    ]
  },
  Implementation_WorkPackage: {
    name: "Implementation_WorkPackage",
    signature: "Implementation_WorkPackage(alias, label, nest=0)",
    summary: "ArchiMate macro (Implementation) to model the **Implementation WorkPackage** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Implementation_WorkPackage(alias, label)"
    ]
  },
  Junction_And: {
    name: "Junction_And",
    signature: "Junction_And(alias, label)",
    summary: "ArchiMate macro (Relationship) to model the **Junction And** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Junction_And(alias, label)"
    ]
  },
  Junction_Or: {
    name: "Junction_Or",
    signature: "Junction_Or(alias, label)",
    summary: "ArchiMate macro (Relationship) to model the **Junction Or** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Junction_Or(alias, label)"
    ]
  },
  Lay_D: {
    name: "Lay_D",
    signature: "Lay_D(e_from, e_to)",
    summary: "ArchiMate macro (Relationship) to model the **Lay D** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Lay_D(e_from, e_to)"
    ]
  },
  Lay_L: {
    name: "Lay_L",
    signature: "Lay_L(e_from, e_to)",
    summary: "ArchiMate macro (Relationship) to model the **Lay L** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Lay_L(e_from, e_to)"
    ]
  },
  Lay_R: {
    name: "Lay_R",
    signature: "Lay_R(e_from, e_to)",
    summary: "ArchiMate macro (Relationship) to model the **Lay R** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Lay_R(e_from, e_to)"
    ]
  },
  Lay_U: {
    name: "Lay_U",
    signature: "Lay_U(e_from, e_to)",
    summary: "ArchiMate macro (Relationship) to model the **Lay U** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Lay_U(e_from, e_to)"
    ]
  },
  Motivation_Assessment: {
    name: "Motivation_Assessment",
    signature: "Motivation_Assessment(alias, label, nest=0)",
    summary: "ArchiMate macro (Motivation) to model the **Motivation Assessment** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Motivation_Assessment(alias, label)"
    ]
  },
  Motivation_Constraint: {
    name: "Motivation_Constraint",
    signature: "Motivation_Constraint(alias, label, nest=0)",
    summary: "ArchiMate macro (Motivation) to model the **Motivation Constraint** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Motivation_Constraint(alias, label)"
    ]
  },
  Motivation_Driver: {
    name: "Motivation_Driver",
    signature: "Motivation_Driver(alias, label, nest=0)",
    summary: "ArchiMate macro (Motivation) to model the **Motivation Driver** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Motivation_Driver(alias, label)"
    ]
  },
  Motivation_Goal: {
    name: "Motivation_Goal",
    signature: "Motivation_Goal(alias, label, nest=0)",
    summary: "ArchiMate macro (Motivation) to model the **Motivation Goal** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Motivation_Goal(alias, label)"
    ]
  },
  Motivation_Meaning: {
    name: "Motivation_Meaning",
    signature: "Motivation_Meaning(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "ArchiMate macro (Motivation) to model the **Motivation Meaning** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Motivation_Meaning(alias, label)"
    ]
  },
  Motivation_Outcome: {
    name: "Motivation_Outcome",
    signature: "Motivation_Outcome(alias, label, nest=0)",
    summary: "ArchiMate macro (Motivation) to model the **Motivation Outcome** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Motivation_Outcome(alias, label)"
    ]
  },
  Motivation_Principle: {
    name: "Motivation_Principle",
    signature: "Motivation_Principle(alias, label, nest=0)",
    summary: "ArchiMate macro (Motivation) to model the **Motivation Principle** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Motivation_Principle(alias, label)"
    ]
  },
  Motivation_Requirement: {
    name: "Motivation_Requirement",
    signature: "Motivation_Requirement(alias, label, nest=0)",
    summary: "ArchiMate macro (Motivation) to model the **Motivation Requirement** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Motivation_Requirement(alias, label)"
    ]
  },
  Motivation_Stakeholder: {
    name: "Motivation_Stakeholder",
    signature: "Motivation_Stakeholder(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "ArchiMate macro (Motivation) to model the **Motivation Stakeholder** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Motivation_Stakeholder(alias, label)"
    ]
  },
  Motivation_Value: {
    name: "Motivation_Value",
    signature: "Motivation_Value(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "ArchiMate macro (Motivation) to model the **Motivation Value** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Motivation_Value(alias, label)"
    ]
  },
  Other_Grouping: {
    name: "Other_Grouping",
    signature: "Other_Grouping(alias, label)",
    summary: "ArchiMate macro (Other) to model the **Other Grouping** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Other_Grouping(alias, label)"
    ]
  },
  Other_Location: {
    name: "Other_Location",
    signature: "Other_Location(alias, label, nest=0)",
    summary: "ArchiMate macro (Other) to model the **Other Location** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Other_Location(alias, label)"
    ]
  },
  Physical_DistributionNetwork: {
    name: "Physical_DistributionNetwork",
    signature: "Physical_DistributionNetwork(alias, label, nest=0)",
    summary: "ArchiMate macro (Technology) to model the **Physical DistributionNetwork** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Physical_DistributionNetwork(alias, label)"
    ]
  },
  Physical_Equipment: {
    name: "Physical_Equipment",
    signature: "Physical_Equipment(alias, label, nest=0)",
    summary: "ArchiMate macro (Technology) to model the **Physical Equipment** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Physical_Equipment(alias, label)"
    ]
  },
  Physical_Facility: {
    name: "Physical_Facility",
    signature: "Physical_Facility(alias, label, nest=0)",
    summary: "ArchiMate macro (Technology) to model the **Physical Facility** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Physical_Facility(alias, label)"
    ]
  },
  Physical_Material: {
    name: "Physical_Material",
    signature: "Physical_Material(alias, label, nest=0)",
    summary: "ArchiMate macro (Technology) to model the **Physical Material** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Physical_Material(alias, label)"
    ]
  },
  Rel_: {
    name: "Rel_",
    signature: "Rel_(sourceAlias, targetAlias, label, direction=\"\")",
    summary: "ArchiMate relationship: .",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_(sourceAlias, targetAlias)"
    ]
  },
  Rel_Access: {
    name: "Rel_Access",
    signature: "Rel_Access(From, To, label=\"\")",
    summary: "ArchiMate relationship: access.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access(From, To)"
    ]
  },
  Rel_Access_Down: {
    name: "Rel_Access_Down",
    signature: "Rel_Access_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: access down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_Down(From, To)"
    ]
  },
  Rel_Access_Left: {
    name: "Rel_Access_Left",
    signature: "Rel_Access_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: access left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_Left(From, To)"
    ]
  },
  Rel_Access_Right: {
    name: "Rel_Access_Right",
    signature: "Rel_Access_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: access right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_Right(From, To)"
    ]
  },
  Rel_Access_Up: {
    name: "Rel_Access_Up",
    signature: "Rel_Access_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: access up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_Up(From, To)"
    ]
  },
  Rel_Access_r: {
    name: "Rel_Access_r",
    signature: "Rel_Access_r(From, To, label=\"\")",
    summary: "ArchiMate relationship: access r.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_r(From, To)"
    ]
  },
  Rel_Access_r_Down: {
    name: "Rel_Access_r_Down",
    signature: "Rel_Access_r_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: access r down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_r_Down(From, To)"
    ]
  },
  Rel_Access_r_Left: {
    name: "Rel_Access_r_Left",
    signature: "Rel_Access_r_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: access r left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_r_Left(From, To)"
    ]
  },
  Rel_Access_r_Right: {
    name: "Rel_Access_r_Right",
    signature: "Rel_Access_r_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: access r right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_r_Right(From, To)"
    ]
  },
  Rel_Access_r_Up: {
    name: "Rel_Access_r_Up",
    signature: "Rel_Access_r_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: access r up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_r_Up(From, To)"
    ]
  },
  Rel_Access_rw: {
    name: "Rel_Access_rw",
    signature: "Rel_Access_rw(From, To, label=\"\")",
    summary: "ArchiMate relationship: access rw.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_rw(From, To)"
    ]
  },
  Rel_Access_rw_Down: {
    name: "Rel_Access_rw_Down",
    signature: "Rel_Access_rw_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: access rw down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_rw_Down(From, To)"
    ]
  },
  Rel_Access_rw_Left: {
    name: "Rel_Access_rw_Left",
    signature: "Rel_Access_rw_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: access rw left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_rw_Left(From, To)"
    ]
  },
  Rel_Access_rw_Right: {
    name: "Rel_Access_rw_Right",
    signature: "Rel_Access_rw_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: access rw right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_rw_Right(From, To)"
    ]
  },
  Rel_Access_rw_Up: {
    name: "Rel_Access_rw_Up",
    signature: "Rel_Access_rw_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: access rw up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_rw_Up(From, To)"
    ]
  },
  Rel_Access_w: {
    name: "Rel_Access_w",
    signature: "Rel_Access_w(From, To, label=\"\")",
    summary: "ArchiMate relationship: access w.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_w(From, To)"
    ]
  },
  Rel_Access_w_Down: {
    name: "Rel_Access_w_Down",
    signature: "Rel_Access_w_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: access w down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_w_Down(From, To)"
    ]
  },
  Rel_Access_w_Left: {
    name: "Rel_Access_w_Left",
    signature: "Rel_Access_w_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: access w left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_w_Left(From, To)"
    ]
  },
  Rel_Access_w_Right: {
    name: "Rel_Access_w_Right",
    signature: "Rel_Access_w_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: access w right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_w_Right(From, To)"
    ]
  },
  Rel_Access_w_Up: {
    name: "Rel_Access_w_Up",
    signature: "Rel_Access_w_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: access w up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Access_w_Up(From, To)"
    ]
  },
  Rel_Aggregation: {
    name: "Rel_Aggregation",
    signature: "Rel_Aggregation(From, To, label=\"\")",
    summary: "ArchiMate relationship: aggregation.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Aggregation(From, To)"
    ]
  },
  Rel_Aggregation_Down: {
    name: "Rel_Aggregation_Down",
    signature: "Rel_Aggregation_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: aggregation down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Aggregation_Down(From, To)"
    ]
  },
  Rel_Aggregation_Left: {
    name: "Rel_Aggregation_Left",
    signature: "Rel_Aggregation_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: aggregation left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Aggregation_Left(From, To)"
    ]
  },
  Rel_Aggregation_Right: {
    name: "Rel_Aggregation_Right",
    signature: "Rel_Aggregation_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: aggregation right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Aggregation_Right(From, To)"
    ]
  },
  Rel_Aggregation_Up: {
    name: "Rel_Aggregation_Up",
    signature: "Rel_Aggregation_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: aggregation up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Aggregation_Up(From, To)"
    ]
  },
  Rel_Assignment: {
    name: "Rel_Assignment",
    signature: "Rel_Assignment(From, To, label=\"\")",
    summary: "ArchiMate relationship: assignment.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Assignment(From, To)"
    ]
  },
  Rel_Assignment_Down: {
    name: "Rel_Assignment_Down",
    signature: "Rel_Assignment_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: assignment down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Assignment_Down(From, To)"
    ]
  },
  Rel_Assignment_Left: {
    name: "Rel_Assignment_Left",
    signature: "Rel_Assignment_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: assignment left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Assignment_Left(From, To)"
    ]
  },
  Rel_Assignment_Right: {
    name: "Rel_Assignment_Right",
    signature: "Rel_Assignment_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: assignment right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Assignment_Right(From, To)"
    ]
  },
  Rel_Assignment_Up: {
    name: "Rel_Assignment_Up",
    signature: "Rel_Assignment_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: assignment up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Assignment_Up(From, To)"
    ]
  },
  Rel_Association: {
    name: "Rel_Association",
    signature: "Rel_Association(From, To, label=\"\")",
    summary: "ArchiMate relationship: association.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Association(From, To)"
    ]
  },
  Rel_Association_Down: {
    name: "Rel_Association_Down",
    signature: "Rel_Association_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: association down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Association_Down(From, To)"
    ]
  },
  Rel_Association_Left: {
    name: "Rel_Association_Left",
    signature: "Rel_Association_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: association left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Association_Left(From, To)"
    ]
  },
  Rel_Association_Right: {
    name: "Rel_Association_Right",
    signature: "Rel_Association_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: association right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Association_Right(From, To)"
    ]
  },
  Rel_Association_Up: {
    name: "Rel_Association_Up",
    signature: "Rel_Association_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: association up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Association_Up(From, To)"
    ]
  },
  Rel_Association_dir: {
    name: "Rel_Association_dir",
    signature: "Rel_Association_dir(From, To, label=\"\")",
    summary: "ArchiMate relationship: association dir.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Association_dir(From, To)"
    ]
  },
  Rel_Association_dir_Down: {
    name: "Rel_Association_dir_Down",
    signature: "Rel_Association_dir_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: association dir down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Association_dir_Down(From, To)"
    ]
  },
  Rel_Association_dir_Left: {
    name: "Rel_Association_dir_Left",
    signature: "Rel_Association_dir_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: association dir left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Association_dir_Left(From, To)"
    ]
  },
  Rel_Association_dir_Right: {
    name: "Rel_Association_dir_Right",
    signature: "Rel_Association_dir_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: association dir right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Association_dir_Right(From, To)"
    ]
  },
  Rel_Association_dir_Up: {
    name: "Rel_Association_dir_Up",
    signature: "Rel_Association_dir_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: association dir up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Association_dir_Up(From, To)"
    ]
  },
  Rel_Composition: {
    name: "Rel_Composition",
    signature: "Rel_Composition(From, To, label=\"\")",
    summary: "ArchiMate relationship: composition.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Composition(From, To)"
    ]
  },
  Rel_Composition_Down: {
    name: "Rel_Composition_Down",
    signature: "Rel_Composition_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: composition down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Composition_Down(From, To)"
    ]
  },
  Rel_Composition_Left: {
    name: "Rel_Composition_Left",
    signature: "Rel_Composition_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: composition left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Composition_Left(From, To)"
    ]
  },
  Rel_Composition_Right: {
    name: "Rel_Composition_Right",
    signature: "Rel_Composition_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: composition right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Composition_Right(From, To)"
    ]
  },
  Rel_Composition_Up: {
    name: "Rel_Composition_Up",
    signature: "Rel_Composition_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: composition up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Composition_Up(From, To)"
    ]
  },
  Rel_Flow: {
    name: "Rel_Flow",
    signature: "Rel_Flow(From, To, label=\"\")",
    summary: "ArchiMate relationship: flow.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Flow(From, To)"
    ]
  },
  Rel_Flow_Down: {
    name: "Rel_Flow_Down",
    signature: "Rel_Flow_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: flow down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Flow_Down(From, To)"
    ]
  },
  Rel_Flow_Left: {
    name: "Rel_Flow_Left",
    signature: "Rel_Flow_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: flow left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Flow_Left(From, To)"
    ]
  },
  Rel_Flow_Right: {
    name: "Rel_Flow_Right",
    signature: "Rel_Flow_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: flow right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Flow_Right(From, To)"
    ]
  },
  Rel_Flow_Up: {
    name: "Rel_Flow_Up",
    signature: "Rel_Flow_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: flow up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Flow_Up(From, To)"
    ]
  },
  Rel_Influence: {
    name: "Rel_Influence",
    signature: "Rel_Influence(From, To, label=\"\")",
    summary: "ArchiMate relationship: influence.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Influence(From, To)"
    ]
  },
  Rel_Influence_Down: {
    name: "Rel_Influence_Down",
    signature: "Rel_Influence_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: influence down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Influence_Down(From, To)"
    ]
  },
  Rel_Influence_Left: {
    name: "Rel_Influence_Left",
    signature: "Rel_Influence_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: influence left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Influence_Left(From, To)"
    ]
  },
  Rel_Influence_Right: {
    name: "Rel_Influence_Right",
    signature: "Rel_Influence_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: influence right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Influence_Right(From, To)"
    ]
  },
  Rel_Influence_Up: {
    name: "Rel_Influence_Up",
    signature: "Rel_Influence_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: influence up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Influence_Up(From, To)"
    ]
  },
  Rel_Realization: {
    name: "Rel_Realization",
    signature: "Rel_Realization(From, To, label=\"\")",
    summary: "ArchiMate relationship: realization.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Realization(From, To)"
    ]
  },
  Rel_Realization_Down: {
    name: "Rel_Realization_Down",
    signature: "Rel_Realization_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: realization down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Realization_Down(From, To)"
    ]
  },
  Rel_Realization_Left: {
    name: "Rel_Realization_Left",
    signature: "Rel_Realization_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: realization left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Realization_Left(From, To)"
    ]
  },
  Rel_Realization_Right: {
    name: "Rel_Realization_Right",
    signature: "Rel_Realization_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: realization right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Realization_Right(From, To)"
    ]
  },
  Rel_Realization_Up: {
    name: "Rel_Realization_Up",
    signature: "Rel_Realization_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: realization up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Realization_Up(From, To)"
    ]
  },
  Rel_Serving: {
    name: "Rel_Serving",
    signature: "Rel_Serving(From, To, label=\"\")",
    summary: "ArchiMate relationship: serving.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Serving(From, To)"
    ]
  },
  Rel_Serving_Down: {
    name: "Rel_Serving_Down",
    signature: "Rel_Serving_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: serving down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Serving_Down(From, To)"
    ]
  },
  Rel_Serving_Left: {
    name: "Rel_Serving_Left",
    signature: "Rel_Serving_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: serving left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Serving_Left(From, To)"
    ]
  },
  Rel_Serving_Right: {
    name: "Rel_Serving_Right",
    signature: "Rel_Serving_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: serving right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Serving_Right(From, To)"
    ]
  },
  Rel_Serving_Up: {
    name: "Rel_Serving_Up",
    signature: "Rel_Serving_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: serving up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Serving_Up(From, To)"
    ]
  },
  Rel_Specialization: {
    name: "Rel_Specialization",
    signature: "Rel_Specialization(From, To, label=\"\")",
    summary: "ArchiMate relationship: specialization.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Specialization(From, To)"
    ]
  },
  Rel_Specialization_Down: {
    name: "Rel_Specialization_Down",
    signature: "Rel_Specialization_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: specialization down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Specialization_Down(From, To)"
    ]
  },
  Rel_Specialization_Left: {
    name: "Rel_Specialization_Left",
    signature: "Rel_Specialization_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: specialization left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Specialization_Left(From, To)"
    ]
  },
  Rel_Specialization_Right: {
    name: "Rel_Specialization_Right",
    signature: "Rel_Specialization_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: specialization right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Specialization_Right(From, To)"
    ]
  },
  Rel_Specialization_Up: {
    name: "Rel_Specialization_Up",
    signature: "Rel_Specialization_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: specialization up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Specialization_Up(From, To)"
    ]
  },
  Rel_Triggering: {
    name: "Rel_Triggering",
    signature: "Rel_Triggering(From, To, label=\"\")",
    summary: "ArchiMate relationship: triggering.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Triggering(From, To)"
    ]
  },
  Rel_Triggering_Down: {
    name: "Rel_Triggering_Down",
    signature: "Rel_Triggering_Down(From, To, label=\"\")",
    summary: "ArchiMate relationship: triggering down.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Triggering_Down(From, To)"
    ]
  },
  Rel_Triggering_Left: {
    name: "Rel_Triggering_Left",
    signature: "Rel_Triggering_Left(From, To, label=\"\")",
    summary: "ArchiMate relationship: triggering left.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Triggering_Left(From, To)"
    ]
  },
  Rel_Triggering_Right: {
    name: "Rel_Triggering_Right",
    signature: "Rel_Triggering_Right(From, To, label=\"\")",
    summary: "ArchiMate relationship: triggering right.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Triggering_Right(From, To)"
    ]
  },
  Rel_Triggering_Up: {
    name: "Rel_Triggering_Up",
    signature: "Rel_Triggering_Up(From, To, label=\"\")",
    summary: "ArchiMate relationship: triggering up.",
    details: [
      "Use this relationship when its semantics is the most accurate for your view.",
      "EA tip: if there is a more specific alternative than Association, prefer it."
    ],
    examples: [
      "Rel_Triggering_Up(From, To)"
    ]
  },
  Strategy_Capability: {
    name: "Strategy_Capability",
    signature: "Strategy_Capability(alias, label, nest=0)",
    summary: "ArchiMate macro (Strategy) to model the **Strategy Capability** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Strategy_Capability(alias, label)"
    ]
  },
  Strategy_CourseOfAction: {
    name: "Strategy_CourseOfAction",
    signature: "Strategy_CourseOfAction(alias, label, nest=0)",
    summary: "ArchiMate macro (Strategy) to model the **Strategy CourseOfAction** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Strategy_CourseOfAction(alias, label)"
    ]
  },
  Strategy_Resource: {
    name: "Strategy_Resource",
    signature: "Strategy_Resource(alias, label, nest=0)",
    summary: "ArchiMate macro (Strategy) to model the **Strategy Resource** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Strategy_Resource(alias, label)"
    ]
  },
  Strategy_ValueStream: {
    name: "Strategy_ValueStream",
    signature: "Strategy_ValueStream(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "ArchiMate macro (Strategy) to model the **Strategy ValueStream** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Strategy_ValueStream(alias, label)"
    ]
  },
  Technology_Artifact: {
    name: "Technology_Artifact",
    signature: "Technology_Artifact(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "ArchiMate macro (Technology) to model the **Technology Artifact** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Technology_Artifact(alias, label)"
    ]
  },
  Technology_Collaboration: {
    name: "Technology_Collaboration",
    signature: "Technology_Collaboration(alias, label, nest=0)",
    summary: "ArchiMate macro (Technology) to model the **Technology Collaboration** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Technology_Collaboration(alias, label)"
    ]
  },
  Technology_CommunicationNetwork: {
    name: "Technology_CommunicationNetwork",
    signature: "Technology_CommunicationNetwork(alias, label, nest=0)",
    summary: "ArchiMate macro (Technology) to model the **Technology CommunicationNetwork** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Technology_CommunicationNetwork(alias, label)"
    ]
  },
  Technology_Device: {
    name: "Technology_Device",
    signature: "Technology_Device(alias, label, nest=0)",
    summary: "ArchiMate macro (Technology) to model the **Technology Device** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Technology_Device(alias, label)"
    ]
  },
  Technology_Event: {
    name: "Technology_Event",
    signature: "Technology_Event(alias, label, nest=0)",
    summary: "ArchiMate macro (Technology) to model the **Technology Event** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Technology_Event(alias, label)"
    ]
  },
  Technology_Function: {
    name: "Technology_Function",
    signature: "Technology_Function(alias, label, nest=0)",
    summary: "ArchiMate macro (Technology) to model the **Technology Function** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Technology_Function(alias, label)"
    ]
  },
  Technology_Interaction: {
    name: "Technology_Interaction",
    signature: "Technology_Interaction(alias, label, nest=0)",
    summary: "ArchiMate macro (Technology) to model the **Technology Interaction** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Technology_Interaction(alias, label)"
    ]
  },
  Technology_Interface: {
    name: "Technology_Interface",
    signature: "Technology_Interface(alias, label, nest=0)",
    summary: "ArchiMate macro (Technology) to model the **Technology Interface** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Technology_Interface(alias, label)"
    ]
  },
  Technology_Node: {
    name: "Technology_Node",
    signature: "Technology_Node(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "ArchiMate macro (Technology) to model the **Technology Node** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Technology_Node(alias, label)"
    ]
  },
  Technology_Path: {
    name: "Technology_Path",
    signature: "Technology_Path(alias, label, nest=0)",
    summary: "ArchiMate macro (Technology) to model the **Technology Path** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Technology_Path(alias, label)"
    ]
  },
  Technology_Process: {
    name: "Technology_Process",
    signature: "Technology_Process(alias, label, nest=0)",
    summary: "ArchiMate macro (Technology) to model the **Technology Process** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Technology_Process(alias, label)"
    ]
  },
  Technology_Service: {
    name: "Technology_Service",
    signature: "Technology_Service(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "ArchiMate macro (Technology) to model the **Technology Service** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Technology_Service(alias, label)"
    ]
  },
  Technology_SystemSoftware: {
    name: "Technology_SystemSoftware",
    signature: "Technology_SystemSoftware(alias, label, nest=0)",
    summary: "ArchiMate macro (Technology) to model the **Technology SystemSoftware** element.",
    details: [
      "Use it to describe the architecture model while avoiding unnecessary low-level details.",
      "Connect it with relationships to explain dependencies, realization, and service consumption."
    ],
    examples: [
      "Technology_SystemSoftware(alias, label)"
    ]
  }
};
