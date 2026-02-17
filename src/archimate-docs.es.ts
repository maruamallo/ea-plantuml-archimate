export type MacroDoc = {
  name: string;
  signature?: string;
  summary: string;
  details?: string[];
  examples?: string[];
};

export const ARCHIMATE_DOCS_ES: Record<string, MacroDoc> = {
  Application_Collaboration: {
    name: "Application_Collaboration",
    signature: "Application_Collaboration(alias, label, nest=0)",
    summary: "Macro ArchiMate (Application) para modelar el elemento **Application Collaboration**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Application_Collaboration(alias, label)"
    ]
  },
  Application_Component: {
    name: "Application_Component",
    signature: "Application_Component(alias, label, nest=0)",
    summary: "Macro ArchiMate (Application) para modelar el elemento **Application Component**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Application_Component(alias, label)"
    ]
  },
  Application_DataObject: {
    name: "Application_DataObject",
    signature: "Application_DataObject(alias, label, nest=0)",
    summary: "Macro ArchiMate (Application) para modelar el elemento **Application DataObject**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Application_DataObject(alias, label)"
    ]
  },
  Application_Event: {
    name: "Application_Event",
    signature: "Application_Event(alias, label, nest=0)",
    summary: "Macro ArchiMate (Application) para modelar el elemento **Application Event**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Application_Event(alias, label)"
    ]
  },
  Application_Function: {
    name: "Application_Function",
    signature: "Application_Function(alias, label, nest=0)",
    summary: "Macro ArchiMate (Application) para modelar el elemento **Application Function**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Application_Function(alias, label)"
    ]
  },
  Application_Interaction: {
    name: "Application_Interaction",
    signature: "Application_Interaction(alias, label, nest=0)",
    summary: "Macro ArchiMate (Application) para modelar el elemento **Application Interaction**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Application_Interaction(alias, label)"
    ]
  },
  Application_Interface: {
    name: "Application_Interface",
    signature: "Application_Interface(alias, label, nest=0)",
    summary: "Macro ArchiMate (Application) para modelar el elemento **Application Interface**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Application_Interface(alias, label)"
    ]
  },
  Application_Process: {
    name: "Application_Process",
    signature: "Application_Process(alias, label, nest=0)",
    summary: "Macro ArchiMate (Application) para modelar el elemento **Application Process**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Application_Process(alias, label)"
    ]
  },
  Application_Service: {
    name: "Application_Service",
    signature: "Application_Service(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "Macro ArchiMate (Application) para modelar el elemento **Application Service**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Application_Service(alias, label)"
    ]
  },
  Boundary: {
    name: "Boundary",
    signature: "Boundary(e_alias, e_label, e_type)",
    summary: "Contenedor visual para organizar el layout del diagrama. No cambia la semántica ArchiMate.",
    details: [
      "Ideal para columnas por capa, dominios o plataformas.",
      "Recomendación: usarlo como marco visual, no como concepto de negocio."
    ],
    examples: [
      "Boundary(e_alias, e_label)"
    ]
  },
  Business_Actor: {
    name: "Business_Actor",
    signature: "Business_Actor(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "Macro ArchiMate (Business) para modelar el elemento **Business Actor**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Business_Actor(alias, label)"
    ]
  },
  Business_Collaboration: {
    name: "Business_Collaboration",
    signature: "Business_Collaboration(alias, label, nest=0)",
    summary: "Macro ArchiMate (Business) para modelar el elemento **Business Collaboration**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Business_Collaboration(alias, label)"
    ]
  },
  Business_Contract: {
    name: "Business_Contract",
    signature: "Business_Contract(alias, label, nest=0)",
    summary: "Macro ArchiMate (Business) para modelar el elemento **Business Contract**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Business_Contract(alias, label)"
    ]
  },
  Business_Event: {
    name: "Business_Event",
    signature: "Business_Event(alias, label, nest=0)",
    summary: "Macro ArchiMate (Business) para modelar el elemento **Business Event**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Business_Event(alias, label)"
    ]
  },
  Business_Function: {
    name: "Business_Function",
    signature: "Business_Function(alias, label, nest=0)",
    summary: "Macro ArchiMate (Business) para modelar el elemento **Business Function**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Business_Function(alias, label)"
    ]
  },
  Business_Interaction: {
    name: "Business_Interaction",
    signature: "Business_Interaction(alias, label, nest=0)",
    summary: "Macro ArchiMate (Business) para modelar el elemento **Business Interaction**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Business_Interaction(alias, label)"
    ]
  },
  Business_Interface: {
    name: "Business_Interface",
    signature: "Business_Interface(alias, label, nest=0)",
    summary: "Macro ArchiMate (Business) para modelar el elemento **Business Interface**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Business_Interface(alias, label)"
    ]
  },
  Business_Location: {
    name: "Business_Location",
    signature: "Business_Location(alias, label, nest=0)",
    summary: "Macro ArchiMate (Business) para modelar el elemento **Business Location**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Business_Location(alias, label)"
    ]
  },
  Business_Object: {
    name: "Business_Object",
    signature: "Business_Object(alias, label, nest=0)",
    summary: "Macro ArchiMate (Business) para modelar el elemento **Business Object**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Business_Object(alias, label)"
    ]
  },
  Business_Process: {
    name: "Business_Process",
    signature: "Business_Process(alias, label, nest=0)",
    summary: "Macro ArchiMate (Business) para modelar el elemento **Business Process**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Business_Process(alias, label)"
    ]
  },
  Business_Product: {
    name: "Business_Product",
    signature: "Business_Product(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "Macro ArchiMate (Business) para modelar el elemento **Business Product**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Business_Product(alias, label)"
    ]
  },
  Business_Representation: {
    name: "Business_Representation",
    signature: "Business_Representation(alias, label, nest=0)",
    summary: "Macro ArchiMate (Business) para modelar el elemento **Business Representation**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Business_Representation(alias, label)"
    ]
  },
  Business_Role: {
    name: "Business_Role",
    signature: "Business_Role(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "Macro ArchiMate (Business) para modelar el elemento **Business Role**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Business_Role(alias, label)"
    ]
  },
  Business_Service: {
    name: "Business_Service",
    signature: "Business_Service(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "Macro ArchiMate (Business) para modelar el elemento **Business Service**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Business_Service(alias, label)"
    ]
  },
  Group: {
    name: "Group",
    signature: "Group(alias, label)",
    summary: "Contenedor visual para organizar el layout del diagrama. No cambia la semántica ArchiMate.",
    details: [
      "Ideal para columnas por capa, dominios o plataformas.",
      "Recomendación: usarlo como marco visual, no como concepto de negocio."
    ],
    examples: [
      "Group(alias, label)"
    ]
  },
  Grouping: {
    name: "Grouping",
    signature: "Grouping(alias, label)",
    summary: "Contenedor visual para organizar el layout del diagrama. No cambia la semántica ArchiMate.",
    details: [
      "Ideal para columnas por capa, dominios o plataformas.",
      "Recomendación: usarlo como marco visual, no como concepto de negocio."
    ],
    examples: [
      "Grouping(alias, label)"
    ]
  },
  Implementation_Deliverable: {
    name: "Implementation_Deliverable",
    signature: "Implementation_Deliverable(alias, label, nest=0)",
    summary: "Macro ArchiMate (Implementation) para modelar el elemento **Implementation Deliverable**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Implementation_Deliverable(alias, label)"
    ]
  },
  Implementation_Event: {
    name: "Implementation_Event",
    signature: "Implementation_Event(alias, label, nest=0)",
    summary: "Macro ArchiMate (Implementation) para modelar el elemento **Implementation Event**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Implementation_Event(alias, label)"
    ]
  },
  Implementation_Gap: {
    name: "Implementation_Gap",
    signature: "Implementation_Gap(alias, label, nest=0)",
    summary: "Macro ArchiMate (Implementation) para modelar el elemento **Implementation Gap**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Implementation_Gap(alias, label)"
    ]
  },
  Implementation_Plateau: {
    name: "Implementation_Plateau",
    signature: "Implementation_Plateau(alias, label, nest=0)",
    summary: "Macro ArchiMate (Implementation) para modelar el elemento **Implementation Plateau**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Implementation_Plateau(alias, label)"
    ]
  },
  Implementation_WorkPackage: {
    name: "Implementation_WorkPackage",
    signature: "Implementation_WorkPackage(alias, label, nest=0)",
    summary: "Macro ArchiMate (Implementation) para modelar el elemento **Implementation WorkPackage**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Implementation_WorkPackage(alias, label)"
    ]
  },
  Junction_And: {
    name: "Junction_And",
    signature: "Junction_And(alias, label)",
    summary: "Macro ArchiMate (Relationship) para modelar el elemento **Junction And**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Junction_And(alias, label)"
    ]
  },
  Junction_Or: {
    name: "Junction_Or",
    signature: "Junction_Or(alias, label)",
    summary: "Macro ArchiMate (Relationship) para modelar el elemento **Junction Or**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Junction_Or(alias, label)"
    ]
  },
  Lay_D: {
    name: "Lay_D",
    signature: "Lay_D(e_from, e_to)",
    summary: "Macro ArchiMate (Relationship) para modelar el elemento **Lay D**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Lay_D(e_from, e_to)"
    ]
  },
  Lay_L: {
    name: "Lay_L",
    signature: "Lay_L(e_from, e_to)",
    summary: "Macro ArchiMate (Relationship) para modelar el elemento **Lay L**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Lay_L(e_from, e_to)"
    ]
  },
  Lay_R: {
    name: "Lay_R",
    signature: "Lay_R(e_from, e_to)",
    summary: "Macro ArchiMate (Relationship) para modelar el elemento **Lay R**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Lay_R(e_from, e_to)"
    ]
  },
  Lay_U: {
    name: "Lay_U",
    signature: "Lay_U(e_from, e_to)",
    summary: "Macro ArchiMate (Relationship) para modelar el elemento **Lay U**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Lay_U(e_from, e_to)"
    ]
  },
  Motivation_Assessment: {
    name: "Motivation_Assessment",
    signature: "Motivation_Assessment(alias, label, nest=0)",
    summary: "Macro ArchiMate (Motivation) para modelar el elemento **Motivation Assessment**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Motivation_Assessment(alias, label)"
    ]
  },
  Motivation_Constraint: {
    name: "Motivation_Constraint",
    signature: "Motivation_Constraint(alias, label, nest=0)",
    summary: "Macro ArchiMate (Motivation) para modelar el elemento **Motivation Constraint**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Motivation_Constraint(alias, label)"
    ]
  },
  Motivation_Driver: {
    name: "Motivation_Driver",
    signature: "Motivation_Driver(alias, label, nest=0)",
    summary: "Macro ArchiMate (Motivation) para modelar el elemento **Motivation Driver**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Motivation_Driver(alias, label)"
    ]
  },
  Motivation_Goal: {
    name: "Motivation_Goal",
    signature: "Motivation_Goal(alias, label, nest=0)",
    summary: "Macro ArchiMate (Motivation) para modelar el elemento **Motivation Goal**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Motivation_Goal(alias, label)"
    ]
  },
  Motivation_Meaning: {
    name: "Motivation_Meaning",
    signature: "Motivation_Meaning(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "Macro ArchiMate (Motivation) para modelar el elemento **Motivation Meaning**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Motivation_Meaning(alias, label)"
    ]
  },
  Motivation_Outcome: {
    name: "Motivation_Outcome",
    signature: "Motivation_Outcome(alias, label, nest=0)",
    summary: "Macro ArchiMate (Motivation) para modelar el elemento **Motivation Outcome**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Motivation_Outcome(alias, label)"
    ]
  },
  Motivation_Principle: {
    name: "Motivation_Principle",
    signature: "Motivation_Principle(alias, label, nest=0)",
    summary: "Macro ArchiMate (Motivation) para modelar el elemento **Motivation Principle**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Motivation_Principle(alias, label)"
    ]
  },
  Motivation_Requirement: {
    name: "Motivation_Requirement",
    signature: "Motivation_Requirement(alias, label, nest=0)",
    summary: "Macro ArchiMate (Motivation) para modelar el elemento **Motivation Requirement**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Motivation_Requirement(alias, label)"
    ]
  },
  Motivation_Stakeholder: {
    name: "Motivation_Stakeholder",
    signature: "Motivation_Stakeholder(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "Macro ArchiMate (Motivation) para modelar el elemento **Motivation Stakeholder**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Motivation_Stakeholder(alias, label)"
    ]
  },
  Motivation_Value: {
    name: "Motivation_Value",
    signature: "Motivation_Value(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "Macro ArchiMate (Motivation) para modelar el elemento **Motivation Value**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Motivation_Value(alias, label)"
    ]
  },
  Other_Grouping: {
    name: "Other_Grouping",
    signature: "Other_Grouping(alias, label)",
    summary: "Macro ArchiMate (Other) para modelar el elemento **Other Grouping**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Other_Grouping(alias, label)"
    ]
  },
  Other_Location: {
    name: "Other_Location",
    signature: "Other_Location(alias, label, nest=0)",
    summary: "Macro ArchiMate (Other) para modelar el elemento **Other Location**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Other_Location(alias, label)"
    ]
  },
  Physical_DistributionNetwork: {
    name: "Physical_DistributionNetwork",
    signature: "Physical_DistributionNetwork(alias, label, nest=0)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Physical DistributionNetwork**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Physical_DistributionNetwork(alias, label)"
    ]
  },
  Physical_Equipment: {
    name: "Physical_Equipment",
    signature: "Physical_Equipment(alias, label, nest=0)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Physical Equipment**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Physical_Equipment(alias, label)"
    ]
  },
  Physical_Facility: {
    name: "Physical_Facility",
    signature: "Physical_Facility(alias, label, nest=0)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Physical Facility**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Physical_Facility(alias, label)"
    ]
  },
  Physical_Material: {
    name: "Physical_Material",
    signature: "Physical_Material(alias, label, nest=0)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Physical Material**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Physical_Material(alias, label)"
    ]
  },
  Rel_: {
    name: "Rel_",
    signature: "Rel_(sourceAlias, targetAlias, label, direction=\"\")",
    summary: "Relación ArchiMate: .",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_(sourceAlias, targetAlias)"
    ]
  },
  Rel_Access: {
    name: "Rel_Access",
    signature: "Rel_Access(From, To, label=\"\")",
    summary: "Relación ArchiMate: access.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access(From, To)"
    ]
  },
  Rel_Access_Down: {
    name: "Rel_Access_Down",
    signature: "Rel_Access_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: access down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_Down(From, To)"
    ]
  },
  Rel_Access_Left: {
    name: "Rel_Access_Left",
    signature: "Rel_Access_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: access left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_Left(From, To)"
    ]
  },
  Rel_Access_Right: {
    name: "Rel_Access_Right",
    signature: "Rel_Access_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: access right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_Right(From, To)"
    ]
  },
  Rel_Access_Up: {
    name: "Rel_Access_Up",
    signature: "Rel_Access_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: access up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_Up(From, To)"
    ]
  },
  Rel_Access_r: {
    name: "Rel_Access_r",
    signature: "Rel_Access_r(From, To, label=\"\")",
    summary: "Relación ArchiMate: access r.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_r(From, To)"
    ]
  },
  Rel_Access_r_Down: {
    name: "Rel_Access_r_Down",
    signature: "Rel_Access_r_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: access r down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_r_Down(From, To)"
    ]
  },
  Rel_Access_r_Left: {
    name: "Rel_Access_r_Left",
    signature: "Rel_Access_r_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: access r left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_r_Left(From, To)"
    ]
  },
  Rel_Access_r_Right: {
    name: "Rel_Access_r_Right",
    signature: "Rel_Access_r_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: access r right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_r_Right(From, To)"
    ]
  },
  Rel_Access_r_Up: {
    name: "Rel_Access_r_Up",
    signature: "Rel_Access_r_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: access r up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_r_Up(From, To)"
    ]
  },
  Rel_Access_rw: {
    name: "Rel_Access_rw",
    signature: "Rel_Access_rw(From, To, label=\"\")",
    summary: "Relación ArchiMate: access rw.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_rw(From, To)"
    ]
  },
  Rel_Access_rw_Down: {
    name: "Rel_Access_rw_Down",
    signature: "Rel_Access_rw_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: access rw down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_rw_Down(From, To)"
    ]
  },
  Rel_Access_rw_Left: {
    name: "Rel_Access_rw_Left",
    signature: "Rel_Access_rw_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: access rw left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_rw_Left(From, To)"
    ]
  },
  Rel_Access_rw_Right: {
    name: "Rel_Access_rw_Right",
    signature: "Rel_Access_rw_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: access rw right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_rw_Right(From, To)"
    ]
  },
  Rel_Access_rw_Up: {
    name: "Rel_Access_rw_Up",
    signature: "Rel_Access_rw_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: access rw up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_rw_Up(From, To)"
    ]
  },
  Rel_Access_w: {
    name: "Rel_Access_w",
    signature: "Rel_Access_w(From, To, label=\"\")",
    summary: "Relación ArchiMate: access w.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_w(From, To)"
    ]
  },
  Rel_Access_w_Down: {
    name: "Rel_Access_w_Down",
    signature: "Rel_Access_w_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: access w down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_w_Down(From, To)"
    ]
  },
  Rel_Access_w_Left: {
    name: "Rel_Access_w_Left",
    signature: "Rel_Access_w_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: access w left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_w_Left(From, To)"
    ]
  },
  Rel_Access_w_Right: {
    name: "Rel_Access_w_Right",
    signature: "Rel_Access_w_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: access w right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_w_Right(From, To)"
    ]
  },
  Rel_Access_w_Up: {
    name: "Rel_Access_w_Up",
    signature: "Rel_Access_w_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: access w up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Access_w_Up(From, To)"
    ]
  },
  Rel_Aggregation: {
    name: "Rel_Aggregation",
    signature: "Rel_Aggregation(From, To, label=\"\")",
    summary: "Relación ArchiMate: aggregation.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Aggregation(From, To)"
    ]
  },
  Rel_Aggregation_Down: {
    name: "Rel_Aggregation_Down",
    signature: "Rel_Aggregation_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: aggregation down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Aggregation_Down(From, To)"
    ]
  },
  Rel_Aggregation_Left: {
    name: "Rel_Aggregation_Left",
    signature: "Rel_Aggregation_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: aggregation left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Aggregation_Left(From, To)"
    ]
  },
  Rel_Aggregation_Right: {
    name: "Rel_Aggregation_Right",
    signature: "Rel_Aggregation_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: aggregation right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Aggregation_Right(From, To)"
    ]
  },
  Rel_Aggregation_Up: {
    name: "Rel_Aggregation_Up",
    signature: "Rel_Aggregation_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: aggregation up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Aggregation_Up(From, To)"
    ]
  },
  Rel_Assignment: {
    name: "Rel_Assignment",
    signature: "Rel_Assignment(From, To, label=\"\")",
    summary: "Relación ArchiMate: assignment.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Assignment(From, To)"
    ]
  },
  Rel_Assignment_Down: {
    name: "Rel_Assignment_Down",
    signature: "Rel_Assignment_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: assignment down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Assignment_Down(From, To)"
    ]
  },
  Rel_Assignment_Left: {
    name: "Rel_Assignment_Left",
    signature: "Rel_Assignment_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: assignment left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Assignment_Left(From, To)"
    ]
  },
  Rel_Assignment_Right: {
    name: "Rel_Assignment_Right",
    signature: "Rel_Assignment_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: assignment right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Assignment_Right(From, To)"
    ]
  },
  Rel_Assignment_Up: {
    name: "Rel_Assignment_Up",
    signature: "Rel_Assignment_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: assignment up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Assignment_Up(From, To)"
    ]
  },
  Rel_Association: {
    name: "Rel_Association",
    signature: "Rel_Association(From, To, label=\"\")",
    summary: "Relación ArchiMate: association.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Association(From, To)"
    ]
  },
  Rel_Association_Down: {
    name: "Rel_Association_Down",
    signature: "Rel_Association_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: association down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Association_Down(From, To)"
    ]
  },
  Rel_Association_Left: {
    name: "Rel_Association_Left",
    signature: "Rel_Association_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: association left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Association_Left(From, To)"
    ]
  },
  Rel_Association_Right: {
    name: "Rel_Association_Right",
    signature: "Rel_Association_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: association right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Association_Right(From, To)"
    ]
  },
  Rel_Association_Up: {
    name: "Rel_Association_Up",
    signature: "Rel_Association_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: association up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Association_Up(From, To)"
    ]
  },
  Rel_Association_dir: {
    name: "Rel_Association_dir",
    signature: "Rel_Association_dir(From, To, label=\"\")",
    summary: "Relación ArchiMate: association dir.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Association_dir(From, To)"
    ]
  },
  Rel_Association_dir_Down: {
    name: "Rel_Association_dir_Down",
    signature: "Rel_Association_dir_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: association dir down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Association_dir_Down(From, To)"
    ]
  },
  Rel_Association_dir_Left: {
    name: "Rel_Association_dir_Left",
    signature: "Rel_Association_dir_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: association dir left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Association_dir_Left(From, To)"
    ]
  },
  Rel_Association_dir_Right: {
    name: "Rel_Association_dir_Right",
    signature: "Rel_Association_dir_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: association dir right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Association_dir_Right(From, To)"
    ]
  },
  Rel_Association_dir_Up: {
    name: "Rel_Association_dir_Up",
    signature: "Rel_Association_dir_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: association dir up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Association_dir_Up(From, To)"
    ]
  },
  Rel_Composition: {
    name: "Rel_Composition",
    signature: "Rel_Composition(From, To, label=\"\")",
    summary: "Relación ArchiMate: composition.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Composition(From, To)"
    ]
  },
  Rel_Composition_Down: {
    name: "Rel_Composition_Down",
    signature: "Rel_Composition_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: composition down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Composition_Down(From, To)"
    ]
  },
  Rel_Composition_Left: {
    name: "Rel_Composition_Left",
    signature: "Rel_Composition_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: composition left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Composition_Left(From, To)"
    ]
  },
  Rel_Composition_Right: {
    name: "Rel_Composition_Right",
    signature: "Rel_Composition_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: composition right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Composition_Right(From, To)"
    ]
  },
  Rel_Composition_Up: {
    name: "Rel_Composition_Up",
    signature: "Rel_Composition_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: composition up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Composition_Up(From, To)"
    ]
  },
  Rel_Flow: {
    name: "Rel_Flow",
    signature: "Rel_Flow(From, To, label=\"\")",
    summary: "Relación ArchiMate: flow.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Flow(From, To)"
    ]
  },
  Rel_Flow_Down: {
    name: "Rel_Flow_Down",
    signature: "Rel_Flow_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: flow down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Flow_Down(From, To)"
    ]
  },
  Rel_Flow_Left: {
    name: "Rel_Flow_Left",
    signature: "Rel_Flow_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: flow left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Flow_Left(From, To)"
    ]
  },
  Rel_Flow_Right: {
    name: "Rel_Flow_Right",
    signature: "Rel_Flow_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: flow right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Flow_Right(From, To)"
    ]
  },
  Rel_Flow_Up: {
    name: "Rel_Flow_Up",
    signature: "Rel_Flow_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: flow up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Flow_Up(From, To)"
    ]
  },
  Rel_Influence: {
    name: "Rel_Influence",
    signature: "Rel_Influence(From, To, label=\"\")",
    summary: "Relación ArchiMate: influence.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Influence(From, To)"
    ]
  },
  Rel_Influence_Down: {
    name: "Rel_Influence_Down",
    signature: "Rel_Influence_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: influence down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Influence_Down(From, To)"
    ]
  },
  Rel_Influence_Left: {
    name: "Rel_Influence_Left",
    signature: "Rel_Influence_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: influence left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Influence_Left(From, To)"
    ]
  },
  Rel_Influence_Right: {
    name: "Rel_Influence_Right",
    signature: "Rel_Influence_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: influence right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Influence_Right(From, To)"
    ]
  },
  Rel_Influence_Up: {
    name: "Rel_Influence_Up",
    signature: "Rel_Influence_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: influence up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Influence_Up(From, To)"
    ]
  },
  Rel_Realization: {
    name: "Rel_Realization",
    signature: "Rel_Realization(From, To, label=\"\")",
    summary: "Relación ArchiMate: realization.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Realization(From, To)"
    ]
  },
  Rel_Realization_Down: {
    name: "Rel_Realization_Down",
    signature: "Rel_Realization_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: realization down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Realization_Down(From, To)"
    ]
  },
  Rel_Realization_Left: {
    name: "Rel_Realization_Left",
    signature: "Rel_Realization_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: realization left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Realization_Left(From, To)"
    ]
  },
  Rel_Realization_Right: {
    name: "Rel_Realization_Right",
    signature: "Rel_Realization_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: realization right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Realization_Right(From, To)"
    ]
  },
  Rel_Realization_Up: {
    name: "Rel_Realization_Up",
    signature: "Rel_Realization_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: realization up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Realization_Up(From, To)"
    ]
  },
  Rel_Serving: {
    name: "Rel_Serving",
    signature: "Rel_Serving(From, To, label=\"\")",
    summary: "Relación ArchiMate: serving.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Serving(From, To)"
    ]
  },
  Rel_Serving_Down: {
    name: "Rel_Serving_Down",
    signature: "Rel_Serving_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: serving down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Serving_Down(From, To)"
    ]
  },
  Rel_Serving_Left: {
    name: "Rel_Serving_Left",
    signature: "Rel_Serving_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: serving left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Serving_Left(From, To)"
    ]
  },
  Rel_Serving_Right: {
    name: "Rel_Serving_Right",
    signature: "Rel_Serving_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: serving right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Serving_Right(From, To)"
    ]
  },
  Rel_Serving_Up: {
    name: "Rel_Serving_Up",
    signature: "Rel_Serving_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: serving up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Serving_Up(From, To)"
    ]
  },
  Rel_Specialization: {
    name: "Rel_Specialization",
    signature: "Rel_Specialization(From, To, label=\"\")",
    summary: "Relación ArchiMate: specialization.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Specialization(From, To)"
    ]
  },
  Rel_Specialization_Down: {
    name: "Rel_Specialization_Down",
    signature: "Rel_Specialization_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: specialization down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Specialization_Down(From, To)"
    ]
  },
  Rel_Specialization_Left: {
    name: "Rel_Specialization_Left",
    signature: "Rel_Specialization_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: specialization left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Specialization_Left(From, To)"
    ]
  },
  Rel_Specialization_Right: {
    name: "Rel_Specialization_Right",
    signature: "Rel_Specialization_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: specialization right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Specialization_Right(From, To)"
    ]
  },
  Rel_Specialization_Up: {
    name: "Rel_Specialization_Up",
    signature: "Rel_Specialization_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: specialization up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Specialization_Up(From, To)"
    ]
  },
  Rel_Triggering: {
    name: "Rel_Triggering",
    signature: "Rel_Triggering(From, To, label=\"\")",
    summary: "Relación ArchiMate: triggering.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Triggering(From, To)"
    ]
  },
  Rel_Triggering_Down: {
    name: "Rel_Triggering_Down",
    signature: "Rel_Triggering_Down(From, To, label=\"\")",
    summary: "Relación ArchiMate: triggering down.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Triggering_Down(From, To)"
    ]
  },
  Rel_Triggering_Left: {
    name: "Rel_Triggering_Left",
    signature: "Rel_Triggering_Left(From, To, label=\"\")",
    summary: "Relación ArchiMate: triggering left.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Triggering_Left(From, To)"
    ]
  },
  Rel_Triggering_Right: {
    name: "Rel_Triggering_Right",
    signature: "Rel_Triggering_Right(From, To, label=\"\")",
    summary: "Relación ArchiMate: triggering right.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Triggering_Right(From, To)"
    ]
  },
  Rel_Triggering_Up: {
    name: "Rel_Triggering_Up",
    signature: "Rel_Triggering_Up(From, To, label=\"\")",
    summary: "Relación ArchiMate: triggering up.",
    details: [
      "Usá esta relación cuando esa semántica sea la más precisa para tu vista.",
      "Tip EA: si la relación tiene una alternativa más específica que Association, preferila."
    ],
    examples: [
      "Rel_Triggering_Up(From, To)"
    ]
  },
  Strategy_Capability: {
    name: "Strategy_Capability",
    signature: "Strategy_Capability(alias, label, nest=0)",
    summary: "Macro ArchiMate (Strategy) para modelar el elemento **Strategy Capability**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Strategy_Capability(alias, label)"
    ]
  },
  Strategy_CourseOfAction: {
    name: "Strategy_CourseOfAction",
    signature: "Strategy_CourseOfAction(alias, label, nest=0)",
    summary: "Macro ArchiMate (Strategy) para modelar el elemento **Strategy CourseOfAction**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Strategy_CourseOfAction(alias, label)"
    ]
  },
  Strategy_Resource: {
    name: "Strategy_Resource",
    signature: "Strategy_Resource(alias, label, nest=0)",
    summary: "Macro ArchiMate (Strategy) para modelar el elemento **Strategy Resource**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Strategy_Resource(alias, label)"
    ]
  },
  Strategy_ValueStream: {
    name: "Strategy_ValueStream",
    signature: "Strategy_ValueStream(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "Macro ArchiMate (Strategy) para modelar el elemento **Strategy ValueStream**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Strategy_ValueStream(alias, label)"
    ]
  },
  Technology_Artifact: {
    name: "Technology_Artifact",
    signature: "Technology_Artifact(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Technology Artifact**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Technology_Artifact(alias, label)"
    ]
  },
  Technology_Collaboration: {
    name: "Technology_Collaboration",
    signature: "Technology_Collaboration(alias, label, nest=0)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Technology Collaboration**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Technology_Collaboration(alias, label)"
    ]
  },
  Technology_CommunicationNetwork: {
    name: "Technology_CommunicationNetwork",
    signature: "Technology_CommunicationNetwork(alias, label, nest=0)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Technology CommunicationNetwork**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Technology_CommunicationNetwork(alias, label)"
    ]
  },
  Technology_Device: {
    name: "Technology_Device",
    signature: "Technology_Device(alias, label, nest=0)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Technology Device**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Technology_Device(alias, label)"
    ]
  },
  Technology_Event: {
    name: "Technology_Event",
    signature: "Technology_Event(alias, label, nest=0)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Technology Event**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Technology_Event(alias, label)"
    ]
  },
  Technology_Function: {
    name: "Technology_Function",
    signature: "Technology_Function(alias, label, nest=0)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Technology Function**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Technology_Function(alias, label)"
    ]
  },
  Technology_Interaction: {
    name: "Technology_Interaction",
    signature: "Technology_Interaction(alias, label, nest=0)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Technology Interaction**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Technology_Interaction(alias, label)"
    ]
  },
  Technology_Interface: {
    name: "Technology_Interface",
    signature: "Technology_Interface(alias, label, nest=0)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Technology Interface**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Technology_Interface(alias, label)"
    ]
  },
  Technology_Node: {
    name: "Technology_Node",
    signature: "Technology_Node(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Technology Node**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Technology_Node(alias, label)"
    ]
  },
  Technology_Path: {
    name: "Technology_Path",
    signature: "Technology_Path(alias, label, nest=0)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Technology Path**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Technology_Path(alias, label)"
    ]
  },
  Technology_Process: {
    name: "Technology_Process",
    signature: "Technology_Process(alias, label, nest=0)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Technology Process**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Technology_Process(alias, label)"
    ]
  },
  Technology_Service: {
    name: "Technology_Service",
    signature: "Technology_Service(alias, label, nest=0, special = $ARCH_SPECIAL_SHAPES)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Technology Service**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Technology_Service(alias, label)"
    ]
  },
  Technology_SystemSoftware: {
    name: "Technology_SystemSoftware",
    signature: "Technology_SystemSoftware(alias, label, nest=0)",
    summary: "Macro ArchiMate (Technology) para modelar el elemento **Technology SystemSoftware**.",
    details: [
      "Usala para describir el modelo a nivel de arquitectura, evitando detalles innecesarios.",
      "Conectala con relaciones para explicar dependencias, realización y consumo de servicios."
    ],
    examples: [
      "Technology_SystemSoftware(alias, label)"
    ]
  }
};
