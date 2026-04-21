window.ISPA_DATA = {
  filters: {
    year: ["2024", "2025", "2026"],
    semester: ["S1", "S2"],
    role: ["staff", "admin", "direction"],
    program: ["all", "INF", "GENCIV", "GEST", "ELEC", "AGRO"]
  },
  kpis: {
    dashboard: [
      { label: "Etudiants inscrits", value: "2,847", meta: "+3.2% vs annee precedente", color: "var(--accent)", href: "./students.html" },
      { label: "Taux de reussite", value: "73%", meta: "Point d'entree vers l'analyse des programmes", color: "var(--ok)", href: "./analytics.html?metric=success" },
      { label: "Taux d'abandon", value: "8.4%", meta: "Suivi des cohortes fragiles", color: "var(--danger)", href: "./students-risk.html?severity=high" },
      { label: "Assiduite moyenne", value: "81%", meta: "Comparer l'engagement par programme", color: "var(--warn)", href: "./analytics.html?metric=attendance" },
      { label: "Etudiants a risque", value: "214", meta: "7.5% du total, cliquer pour agir", color: "var(--accent-3)", href: "./students-risk.html?year=2025&semester=S1" },
      { label: "Satisfaction", value: "3.8/5", meta: "Retour d'experience etudiant", color: "var(--accent-2)", href: "./analytics.html?metric=satisfaction" }
    ],
    students: [
      { label: "Nouveaux inscrits", value: "712", meta: "Recrutement en hausse", color: "var(--accent)" },
      { label: "Redoublants", value: "189", meta: "Besoin de remediations cibles", color: "var(--accent-2)" },
      { label: "Profils critiques", value: "54", meta: "Intervention pedagogique immediate", color: "var(--danger)" },
      { label: "Taux d'assiduite", value: "81%", meta: "Impact direct sur le risque", color: "var(--warn)" }
    ]
  },
  students: [
    {
      id: 1, matricule: "ISPA-25-001", name: "Aicha Kone", program: "INF", programName: "Informatique",
      department: "Sciences numeriques", level: "L1", average: 9.4, attendance: 58, risk: 82, lms: 2.1,
      history: { labels: ["S2 2024", "S1 2025", "S2 2025", "S1 2026"], average: [11.8, 10.9, 9.8, 9.4], attendance: [74, 69, 61, 58] },
      modules: [
        { name: "Algorithmique", grade: 8.5, status: "Critique" },
        { name: "Architecture", grade: 9.1, status: "Fragile" },
        { name: "Mathematiques", grade: 10.2, status: "Sous surveillance" }
      ],
      actions: [
        "Envoyer une alerte au responsable de filiere.",
        "Declencher une seance de tutorat sur Algorithmique.",
        "Verifier la frequentation LMS et programmer un entretien."
      ]
    },
    {
      id: 2, matricule: "ISPA-25-014", name: "Moussa Diarra", program: "GENCIV", programName: "Genie Civil",
      department: "Ingenierie", level: "L2", average: 10.6, attendance: 63, risk: 68, lms: 3.2,
      history: { labels: ["S2 2024", "S1 2025", "S2 2025", "S1 2026"], average: [11.3, 11.1, 10.9, 10.6], attendance: [71, 69, 66, 63] },
      modules: [
        { name: "Resistance des materiaux", grade: 9.9, status: "Critique" },
        { name: "Topographie", grade: 10.4, status: "Fragile" },
        { name: "Beton arme", grade: 11.3, status: "Stable" }
      ],
      actions: [
        "Revue de la charge de travaux pratiques.",
        "Planifier une rencontre avec l'encadreur pedagogique.",
        "Suivre les absences sur les deux prochaines semaines."
      ]
    },
    {
      id: 3, matricule: "ISPA-25-023", name: "Nadia Coulibaly", program: "GEST", programName: "Gestion",
      department: "Management", level: "L3", average: 13.4, attendance: 88, risk: 18, lms: 5.9,
      history: { labels: ["S2 2024", "S1 2025", "S2 2025", "S1 2026"], average: [12.7, 12.9, 13.2, 13.4], attendance: [84, 85, 87, 88] },
      modules: [
        { name: "Finance", grade: 14.1, status: "Stable" },
        { name: "Controle de gestion", grade: 13.2, status: "Stable" },
        { name: "Marketing", grade: 12.9, status: "Stable" }
      ],
      actions: [
        "Maintenir le tutorat d'excellence.",
        "Proposer une participation au mentorat de promotion."
      ]
    },
    {
      id: 4, matricule: "ISPA-25-037", name: "Jean N'Guessan", program: "ELEC", programName: "Electronique",
      department: "Ingenierie", level: "L2", average: 8.9, attendance: 54, risk: 89, lms: 1.8,
      history: { labels: ["S2 2024", "S1 2025", "S2 2025", "S1 2026"], average: [10.7, 9.9, 9.3, 8.9], attendance: [69, 64, 58, 54] },
      modules: [
        { name: "Systemes embarques", grade: 7.9, status: "Critique" },
        { name: "Traitement du signal", grade: 8.7, status: "Critique" },
        { name: "Electronique analogique", grade: 10.1, status: "Fragile" }
      ],
      actions: [
        "Prioriser une alerte sociale et pedagogique.",
        "Planifier un entretien avant la prochaine evaluation.",
        "Verifier l'acces aux plateformes et aux equipements."
      ]
    },
    {
      id: 5, matricule: "ISPA-25-041", name: "Clarisse Bamba", program: "AGRO", programName: "Agronomie",
      department: "Sciences du vivant", level: "L1", average: 11.8, attendance: 76, risk: 34, lms: 4.4,
      history: { labels: ["S2 2024", "S1 2025", "S2 2025", "S1 2026"], average: [11.2, 11.4, 11.7, 11.8], attendance: [71, 73, 75, 76] },
      modules: [
        { name: "Biologie vegetale", grade: 12.8, status: "Stable" },
        { name: "Pedologie", grade: 11.4, status: "Stable" },
        { name: "Statistiques", grade: 10.5, status: "Sous surveillance" }
      ],
      actions: [
        "Consolider le soutien en statistiques.",
        "Maintenir la trajectoire actuelle."
      ]
    },
    {
      id: 6, matricule: "ISPA-25-052", name: "Souleymane Traore", program: "INF", programName: "Informatique",
      department: "Sciences numeriques", level: "M1", average: 14.2, attendance: 92, risk: 12, lms: 7.2,
      history: { labels: ["S2 2024", "S1 2025", "S2 2025", "S1 2026"], average: [13.1, 13.7, 14.0, 14.2], attendance: [86, 88, 90, 92] },
      modules: [
        { name: "IA appliquee", grade: 15.1, status: "Stable" },
        { name: "Data engineering", grade: 14.3, status: "Stable" },
        { name: "Cloud", grade: 13.8, status: "Stable" }
      ],
      actions: [
        "Valoriser comme etudiant ambassadeur.",
        "Impliquer dans le mentorat de cohorte."
      ]
    }
  ],
  programs: [
    { id: 1, code: "INF", name: "Informatique", department: "Sciences numeriques", students: 640, success: 78, attendance: 84, risk: 24, load: 82, criticalCourses: ["Algorithmique", "Base de donnees", "Architecture"], trend: [71, 73, 76, 78] },
    { id: 2, code: "GENCIV", name: "Genie Civil", department: "Ingenierie", students: 520, success: 69, attendance: 79, risk: 38, load: 88, criticalCourses: ["Beton arme", "Topographie", "Resistance des materiaux"], trend: [65, 66, 68, 69] },
    { id: 3, code: "GEST", name: "Gestion", department: "Management", students: 470, success: 76, attendance: 83, risk: 26, load: 74, criticalCourses: ["Comptabilite analytique", "Finance", "Statistiques"], trend: [70, 72, 74, 76] },
    { id: 4, code: "ELEC", name: "Electronique", department: "Ingenierie", students: 410, success: 64, attendance: 72, risk: 46, load: 91, criticalCourses: ["Traitement du signal", "Electronique analogique", "Systemes embarques"], trend: [68, 67, 65, 64] },
    { id: 5, code: "AGRO", name: "Agronomie", department: "Sciences du vivant", students: 380, success: 74, attendance: 81, risk: 29, load: 68, criticalCourses: ["Pedologie", "Hydraulique agricole", "Biostatistiques"], trend: [69, 71, 73, 74] }
  ],
  departments: [
    { name: "Sciences numeriques", programs: 2, students: 860, success: 77, risk: 23, occupation: 84 },
    { name: "Ingenierie", programs: 2, students: 930, success: 66, risk: 42, occupation: 91 },
    { name: "Management", programs: 1, students: 470, success: 76, risk: 26, occupation: 74 },
    { name: "Sciences du vivant", programs: 1, students: 380, success: 74, risk: 29, occupation: 68 }
  ],
  alerts: [
    { title: "Hausse du risque en Electronique L2", body: "Le taux de profils critiques depasse 19% sur les deux derniers mois." },
    { title: "Assiduite en baisse sur Genie Civil", body: "Trois groupes TD affichent une baisse continue des presences." },
    { title: "Surcharge de capacite en Ingenierie", body: "Les salles specialisees sont utilisees a 91% en pointe." }
  ],
  analyticsInsights: [
    { title: "Risque de decrochage", text: "La combinaison faible assiduite + faible usage LMS explique la majorite des alertes critiques." },
    { title: "Priorite budgetaire", text: "Le departement Ingenierie cumule pression capacitaire et baisse de performance, ce qui justifie une action rapide." },
    { title: "Programme resilient", text: "Informatique maintient une trajectoire positive, avec un potentiel de diffusion de bonnes pratiques." },
    { title: "Action gouvernance", text: "Le systeme permet de passer d'un KPI a une liste actionnable de profils ou de programmes concernes." }
  ],
  adminUsers: [
    { name: "Aminata Soro", role: "Admin", scope: "Global", lastActivity: "2026-04-20 16:42", status: "Actif" },
    { name: "Direction des etudes", role: "Direction", scope: "Executif", lastActivity: "2026-04-21 08:10", status: "Actif" },
    { name: "Cellule qualite", role: "Staff", scope: "Analytics", lastActivity: "2026-04-20 14:18", status: "Actif" },
    { name: "Responsable Genie Civil", role: "Staff", scope: "Programme", lastActivity: "2026-04-19 19:02", status: "Revision acces" }
  ],
  pipelines: [
    { name: "Scolarite", detail: "Inscriptions, notes et cohortes", status: "Synchronise" },
    { name: "LMS", detail: "Connexions, activites et remises", status: "Synchronise" },
    { name: "Bibliotheque", detail: "Usage et emprunts", status: "Synchronise" },
    { name: "WiFi / SI", detail: "Traces reseau et incidents", status: "Latence faible" }
  ]
};
