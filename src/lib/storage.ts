import { Athlete, ABCDEvaluation, TreatmentPlan, NutritionalAlert, Report, MealPlan, MealReminder, DailyTracking, NutritionalAnalysis, FoodEntry, User } from './types'
import { generateId } from './utils'

// Sistema de almacenamiento local para la aplicación React+Vite
export class DataStorage {
  private static readonly STORAGE_KEYS = {
    ATHLETES: 'ergo-sanitas-athletes',
    EVALUATIONS: 'ergo-sanitas-evaluations',
    TREATMENT_PLANS: 'ergo-sanitas-treatment-plans',
    ALERTS: 'ergo-sanitas-alerts',
    REPORTS: 'ergo-sanitas-reports',
    SETTINGS: 'ergo-sanitas-settings',
    MEAL_PLANS: 'ergo-sanitas-meal-plans',
    MEAL_REMINDERS: 'ergo-sanitas-meal-reminders',
    DAILY_TRACKING: 'ergo-sanitas-daily-tracking',
    NUTRITIONAL_ANALYSIS: 'ergo-sanitas-nutritional-analysis',
    FOOD_ENTRIES: 'ergo-sanitas-food-entries',
    USERS: 'ergo-sanitas-users',
    CURRENT_USER: 'ergo-sanitas-current-user'
  }

  // Métodos para manejo de errores y validación
  private static handleStorageError(operation: string, error: any): void {
    console.error(`Error in ${operation}:`, error)
  }

  private static safeParseJSON<T>(data: string | null, defaultValue: T): T {
    if (!data) return defaultValue
    
    try {
      return JSON.parse(data)
    } catch (error) {
      this.handleStorageError('JSON parsing', error)
      return defaultValue
    }
  }

  private static safeSetItem(key: string, data: any): void {
    try {
      localStorage.setItem(key, JSON.stringify(data))
    } catch (error) {
      this.handleStorageError('localStorage setItem', error)
      throw new Error('No se pudo guardar la información. Verifique el espacio disponible.')
    }
  }

  // ==================== MÉTODOS PARA USUARIOS Y AUTENTICACIÓN ====================

  static getUsers(): User[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.USERS)
    return this.safeParseJSON(data, [])
  }

  static saveUser(user: User): void {
    const users = this.getUsers()
    const existingIndex = users.findIndex(u => u.id === user.id)
    
    if (existingIndex >= 0) {
      users[existingIndex] = user
    } else {
      users.push(user)
    }
    
    this.safeSetItem(this.STORAGE_KEYS.USERS, users)
  }

  static getUserByEmail(email: string): User | null {
    const users = this.getUsers()
    return users.find(u => u.email === email) || null
  }

  static getUserById(id: string): User | null {
    const users = this.getUsers()
    return users.find(u => u.id === id) || null
  }

  static getCurrentUser(): User | null {
    const data = localStorage.getItem(this.STORAGE_KEYS.CURRENT_USER)
    return this.safeParseJSON(data, null)
  }

  static setCurrentUser(user: User | null): void {
    if (user) {
      this.safeSetItem(this.STORAGE_KEYS.CURRENT_USER, user)
    } else {
      localStorage.removeItem(this.STORAGE_KEYS.CURRENT_USER)
    }
  }

  static updateUserLastLogin(userId: string): void {
    const users = this.getUsers()
    const user = users.find(u => u.id === userId)
    
    if (user) {
      user.lastLogin = new Date().toISOString()
      this.safeSetItem(this.STORAGE_KEYS.USERS, users)
      
      // También actualizar el usuario actual si es el mismo
      const currentUser = this.getCurrentUser()
      if (currentUser && currentUser.id === userId) {
        this.setCurrentUser(user)
      }
    }
  }

  // ==================== MÉTODOS PARA ATLETAS ====================

  static getAthletes(): Athlete[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.ATHLETES)
    return this.safeParseJSON(data, [])
  }

  static saveAthlete(athlete: Athlete): void {
    const athletes = this.getAthletes()
    const existingIndex = athletes.findIndex(a => a.id === athlete.id)
    
    if (existingIndex >= 0) {
      athletes[existingIndex] = athlete
    } else {
      athletes.push(athlete)
    }
    
    this.safeSetItem(this.STORAGE_KEYS.ATHLETES, athletes)
  }

  static getAthleteById(id: string): Athlete | null {
    const athletes = this.getAthletes()
    return athletes.find(a => a.id === id) || null
  }

  static deleteAthlete(id: string): void {
    const athletes = this.getAthletes().filter(a => a.id !== id)
    this.safeSetItem(this.STORAGE_KEYS.ATHLETES, athletes)
    
    // También eliminar datos relacionados
    this.deleteEvaluationsByAthleteId(id)
    this.deleteTreatmentPlansByAthleteId(id)
    this.deleteAlertsByAthleteId(id)
    this.deleteMealPlansByAthleteId(id)
    this.deleteMealRemindersByAthleteId(id)
    this.deleteDailyTrackingByAthleteId(id)
    this.deleteFoodEntriesByAthleteId(id)
  }

  // ==================== MÉTODOS PARA EVALUACIONES ABCD ====================

  static getEvaluations(): ABCDEvaluation[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.EVALUATIONS)
    return this.safeParseJSON(data, [])
  }

  static saveEvaluation(evaluation: ABCDEvaluation): void {
    const evaluations = this.getEvaluations()
    const existingIndex = evaluations.findIndex(e => e.id === evaluation.id)
    
    if (existingIndex >= 0) {
      evaluations[existingIndex] = evaluation
    } else {
      evaluations.push(evaluation)
    }
    
    this.safeSetItem(this.STORAGE_KEYS.EVALUATIONS, evaluations)
  }

  static getEvaluationsByAthleteId(athleteId: string): ABCDEvaluation[] {
    return this.getEvaluations().filter(e => e.athleteId === athleteId)
  }

  static deleteEvaluationsByAthleteId(athleteId: string): void {
    const evaluations = this.getEvaluations().filter(e => e.athleteId !== athleteId)
    this.safeSetItem(this.STORAGE_KEYS.EVALUATIONS, evaluations)
  }

  // ==================== MÉTODOS PARA PLANES DE TRATAMIENTO ====================

  static getTreatmentPlans(): TreatmentPlan[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.TREATMENT_PLANS)
    return this.safeParseJSON(data, [])
  }

  static saveTreatmentPlan(plan: TreatmentPlan): void {
    const plans = this.getTreatmentPlans()
    const existingIndex = plans.findIndex(p => p.id === plan.id)
    
    if (existingIndex >= 0) {
      plans[existingIndex] = plan
    } else {
      plans.push(plan)
    }
    
    this.safeSetItem(this.STORAGE_KEYS.TREATMENT_PLANS, plans)
  }

  static getTreatmentPlansByAthleteId(athleteId: string): TreatmentPlan[] {
    return this.getTreatmentPlans().filter(p => p.athleteId === athleteId)
  }

  static deleteTreatmentPlansByAthleteId(athleteId: string): void {
    const plans = this.getTreatmentPlans().filter(p => p.athleteId !== athleteId)
    this.safeSetItem(this.STORAGE_KEYS.TREATMENT_PLANS, plans)
  }

  // ==================== MÉTODOS PARA ALERTAS ====================

  static getAlerts(): NutritionalAlert[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.ALERTS)
    return this.safeParseJSON(data, [])
  }

  static saveAlert(alert: NutritionalAlert): void {
    const alerts = this.getAlerts()
    const existingIndex = alerts.findIndex(a => a.id === alert.id)
    
    if (existingIndex >= 0) {
      alerts[existingIndex] = alert
    } else {
      alerts.push(alert)
    }
    
    this.safeSetItem(this.STORAGE_KEYS.ALERTS, alerts)
  }

  static getActiveAlerts(): NutritionalAlert[] {
    return this.getAlerts().filter(a => !a.resolved)
  }

  static getAlertsByAthleteId(athleteId: string): NutritionalAlert[] {
    return this.getAlerts().filter(a => a.athleteId === athleteId)
  }

  static deleteAlertsByAthleteId(athleteId: string): void {
    const alerts = this.getAlerts().filter(a => a.athleteId !== athleteId)
    this.safeSetItem(this.STORAGE_KEYS.ALERTS, alerts)
  }

  static resolveAlert(alertId: string): void {
    const alerts = this.getAlerts()
    const alert = alerts.find(a => a.id === alertId)
    
    if (alert) {
      alert.resolved = true
      alert.resolvedDate = new Date().toISOString()
      this.safeSetItem(this.STORAGE_KEYS.ALERTS, alerts)
    }
  }

  // ==================== MÉTODOS PARA REPORTES ====================

  static getReports(): Report[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.REPORTS)
    return this.safeParseJSON(data, [])
  }

  static saveReport(report: Report): void {
    const reports = this.getReports()
    const existingIndex = reports.findIndex(r => r.id === report.id)
    
    if (existingIndex >= 0) {
      reports[existingIndex] = report
    } else {
      reports.push(report)
    }
    
    this.safeSetItem(this.STORAGE_KEYS.REPORTS, reports)
  }

  // ==================== MÉTODOS PARA PLANES ALIMENTICIOS ====================

  static getMealPlans(): MealPlan[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.MEAL_PLANS)
    return this.safeParseJSON(data, [])
  }

  static saveMealPlan(mealPlan: MealPlan): void {
    const mealPlans = this.getMealPlans()
    const existingIndex = mealPlans.findIndex(mp => mp.id === mealPlan.id)
    
    if (existingIndex >= 0) {
      mealPlans[existingIndex] = mealPlan
    } else {
      mealPlans.push(mealPlan)
    }
    
    this.safeSetItem(this.STORAGE_KEYS.MEAL_PLANS, mealPlans)
  }

  static getMealPlanById(id: string): MealPlan | null {
    const mealPlans = this.getMealPlans()
    return mealPlans.find(mp => mp.id === id) || null
  }

  static getMealPlansByAthleteId(athleteId: string): MealPlan[] {
    return this.getMealPlans().filter(mp => mp.athleteId === athleteId)
  }

  static getActiveMealPlanByAthleteId(athleteId: string): MealPlan | null {
    const mealPlans = this.getMealPlansByAthleteId(athleteId)
    return mealPlans.find(mp => mp.status === 'active') || null
  }

  static deleteMealPlan(id: string): void {
    const mealPlans = this.getMealPlans().filter(mp => mp.id !== id)
    this.safeSetItem(this.STORAGE_KEYS.MEAL_PLANS, mealPlans)
    
    // También eliminar datos relacionados
    this.deleteMealRemindersByMealPlanId(id)
    this.deleteDailyTrackingByMealPlanId(id)
  }

  static deleteMealPlansByAthleteId(athleteId: string): void {
    const mealPlans = this.getMealPlans().filter(mp => mp.athleteId !== athleteId)
    this.safeSetItem(this.STORAGE_KEYS.MEAL_PLANS, mealPlans)
  }

  // ==================== MÉTODOS PARA RECORDATORIOS ====================

  static getMealReminders(): MealReminder[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.MEAL_REMINDERS)
    return this.safeParseJSON(data, [])
  }

  static saveMealReminder(reminder: MealReminder): void {
    const reminders = this.getMealReminders()
    const existingIndex = reminders.findIndex(r => r.id === reminder.id)
    
    if (existingIndex >= 0) {
      reminders[existingIndex] = reminder
    } else {
      reminders.push(reminder)
    }
    
    this.safeSetItem(this.STORAGE_KEYS.MEAL_REMINDERS, reminders)
  }

  static getMealRemindersByAthleteId(athleteId: string): MealReminder[] {
    return this.getMealReminders().filter(r => r.athleteId === athleteId)
  }

  static getMealRemindersByMealPlanId(mealPlanId: string): MealReminder[] {
    return this.getMealReminders().filter(r => r.mealPlanId === mealPlanId)
  }

  static getActiveMealReminders(): MealReminder[] {
    return this.getMealReminders().filter(r => r.isActive)
  }

  static deleteMealReminder(id: string): void {
    const reminders = this.getMealReminders().filter(r => r.id !== id)
    this.safeSetItem(this.STORAGE_KEYS.MEAL_REMINDERS, reminders)
  }

  static deleteMealRemindersByMealPlanId(mealPlanId: string): void {
    const reminders = this.getMealReminders().filter(r => r.mealPlanId !== mealPlanId)
    this.safeSetItem(this.STORAGE_KEYS.MEAL_REMINDERS, reminders)
  }

  static deleteMealRemindersByAthleteId(athleteId: string): void {
    const reminders = this.getMealReminders().filter(r => r.athleteId !== athleteId)
    this.safeSetItem(this.STORAGE_KEYS.MEAL_REMINDERS, reminders)
  }

  // ==================== MÉTODOS PARA SEGUIMIENTO DIARIO ====================

  static getDailyTracking(): DailyTracking[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.DAILY_TRACKING)
    return this.safeParseJSON(data, [])
  }

  static saveDailyTracking(tracking: DailyTracking): void {
    const trackings = this.getDailyTracking()
    const existingIndex = trackings.findIndex(t => t.id === tracking.id)
    
    if (existingIndex >= 0) {
      trackings[existingIndex] = tracking
    } else {
      trackings.push(tracking)
    }
    
    this.safeSetItem(this.STORAGE_KEYS.DAILY_TRACKING, trackings)
  }

  static getDailyTrackingByAthleteId(athleteId: string): DailyTracking[] {
    return this.getDailyTracking().filter(t => t.athleteId === athleteId)
  }

  static getDailyTrackingByMealPlanId(mealPlanId: string): DailyTracking[] {
    return this.getDailyTracking().filter(t => t.mealPlanId === mealPlanId)
  }

  static getDailyTrackingByDate(athleteId: string, date: string): DailyTracking | null {
    const trackings = this.getDailyTrackingByAthleteId(athleteId)
    return trackings.find(t => t.date === date) || null
  }

  static deleteDailyTracking(id: string): void {
    const trackings = this.getDailyTracking().filter(t => t.id !== id)
    this.safeSetItem(this.STORAGE_KEYS.DAILY_TRACKING, trackings)
  }

  static deleteDailyTrackingByMealPlanId(mealPlanId: string): void {
    const trackings = this.getDailyTracking().filter(t => t.mealPlanId !== mealPlanId)
    this.safeSetItem(this.STORAGE_KEYS.DAILY_TRACKING, trackings)
  }

  static deleteDailyTrackingByAthleteId(athleteId: string): void {
    const trackings = this.getDailyTracking().filter(t => t.athleteId !== athleteId)
    this.safeSetItem(this.STORAGE_KEYS.DAILY_TRACKING, trackings)
  }

  // ==================== MÉTODOS PARA ANÁLISIS NUTRICIONAL ====================

  static getNutritionalAnalyses(): NutritionalAnalysis[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.NUTRITIONAL_ANALYSIS)
    return this.safeParseJSON(data, [])
  }

  static saveNutritionalAnalysis(analysis: NutritionalAnalysis): void {
    const analyses = this.getNutritionalAnalyses()
    const existingIndex = analyses.findIndex(a => a.id === analysis.id)
    
    if (existingIndex >= 0) {
      analyses[existingIndex] = analysis
    } else {
      analyses.push(analysis)
    }
    
    this.safeSetItem(this.STORAGE_KEYS.NUTRITIONAL_ANALYSIS, analyses)
  }

  static getNutritionalAnalysisByMealPlanId(mealPlanId: string): NutritionalAnalysis[] {
    return this.getNutritionalAnalyses().filter(a => a.mealPlanId === mealPlanId)
  }

  static getLatestNutritionalAnalysis(mealPlanId: string): NutritionalAnalysis | null {
    const analyses = this.getNutritionalAnalysisByMealPlanId(mealPlanId)
    if (analyses.length === 0) return null
    
    return analyses.sort((a, b) => new Date(b.analysisDate).getTime() - new Date(a.analysisDate).getTime())[0]
  }

  static deleteNutritionalAnalysis(id: string): void {
    const analyses = this.getNutritionalAnalyses().filter(a => a.id !== id)
    this.safeSetItem(this.STORAGE_KEYS.NUTRITIONAL_ANALYSIS, analyses)
  }

  // ==================== MÉTODOS PARA SEGUIMIENTO NUTRICIONAL ====================

  static getFoodEntries(): FoodEntry[] {
    const data = localStorage.getItem(this.STORAGE_KEYS.FOOD_ENTRIES)
    return this.safeParseJSON(data, [])
  }

  static saveFoodEntry(entry: FoodEntry): void {
    const entries = this.getFoodEntries()
    const existingIndex = entries.findIndex(e => e.id === entry.id)
    
    if (existingIndex >= 0) {
      entries[existingIndex] = entry
    } else {
      entries.push(entry)
    }
    
    this.safeSetItem(this.STORAGE_KEYS.FOOD_ENTRIES, entries)
  }

  static getFoodEntriesByAthleteId(athleteId: string): FoodEntry[] {
    return this.getFoodEntries().filter(e => e.athleteId === athleteId)
  }

  static getFoodEntriesByDate(athleteId: string, date: string): FoodEntry[] {
    return this.getFoodEntriesByAthleteId(athleteId).filter(e => e.date === date)
  }

  static getFoodEntriesByDateRange(athleteId: string, startDate: string, endDate: string): FoodEntry[] {
    return this.getFoodEntriesByAthleteId(athleteId).filter(e => 
      e.date >= startDate && e.date <= endDate
    )
  }

  static deleteFoodEntry(id: string): void {
    const entries = this.getFoodEntries().filter(e => e.id !== id)
    this.safeSetItem(this.STORAGE_KEYS.FOOD_ENTRIES, entries)
  }

  static deleteFoodEntriesByAthleteId(athleteId: string): void {
    const entries = this.getFoodEntries().filter(e => e.athleteId !== athleteId)
    this.safeSetItem(this.STORAGE_KEYS.FOOD_ENTRIES, entries)
  }

  // ==================== MÉTODOS DE UTILIDAD ====================

  static exportData(): string {
    const data = {
      athletes: this.getAthletes(),
      evaluations: this.getEvaluations(),
      treatmentPlans: this.getTreatmentPlans(),
      alerts: this.getAlerts(),
      reports: this.getReports(),
      mealPlans: this.getMealPlans(),
      mealReminders: this.getMealReminders(),
      dailyTracking: this.getDailyTracking(),
      nutritionalAnalyses: this.getNutritionalAnalyses(),
      foodEntries: this.getFoodEntries(),
      users: this.getUsers(),
      exportDate: new Date().toISOString(),
      version: '1.0.0'
    }
    
    return JSON.stringify(data, null, 2)
  }

  static importData(jsonData: string): void {
    const data = JSON.parse(jsonData)
    
    // Validar versión si existe
    if (data.version && data.version !== '1.0.0') {
      console.warn('Importing data from different version:', data.version)
    }
    
    // Importar cada tipo de datos si existe
    const dataTypes = [
      { key: 'athletes', storageKey: this.STORAGE_KEYS.ATHLETES },
      { key: 'evaluations', storageKey: this.STORAGE_KEYS.EVALUATIONS },
      { key: 'treatmentPlans', storageKey: this.STORAGE_KEYS.TREATMENT_PLANS },
      { key: 'alerts', storageKey: this.STORAGE_KEYS.ALERTS },
      { key: 'reports', storageKey: this.STORAGE_KEYS.REPORTS },
      { key: 'mealPlans', storageKey: this.STORAGE_KEYS.MEAL_PLANS },
      { key: 'mealReminders', storageKey: this.STORAGE_KEYS.MEAL_REMINDERS },
      { key: 'dailyTracking', storageKey: this.STORAGE_KEYS.DAILY_TRACKING },
      { key: 'nutritionalAnalyses', storageKey: this.STORAGE_KEYS.NUTRITIONAL_ANALYSIS },
      { key: 'foodEntries', storageKey: this.STORAGE_KEYS.FOOD_ENTRIES },
      { key: 'users', storageKey: this.STORAGE_KEYS.USERS }
    ]
    
    dataTypes.forEach(({ key, storageKey }) => {
      if (data[key]) {
        this.safeSetItem(storageKey, data[key])
      }
    })
  }

  static clearAllData(): void {
    Object.values(this.STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key)
    })
  }

  static getStorageInfo(): { used: number; available: number; percentage: number } {
    let used = 0
    
    Object.values(this.STORAGE_KEYS).forEach(key => {
      const data = localStorage.getItem(key)
      if (data) {
        used += data.length
      }
    })
    
    // Estimación del espacio disponible (5MB típico)
    const available = 5 * 1024 * 1024 // 5MB en bytes
    const percentage = (used / available) * 100
    
    return { used, available, percentage }
  }

  // ==================== INICIALIZACIÓN DE DATOS DE EJEMPLO ====================

  static initializeSampleData(): void {
    // Solo inicializar si no hay datos existentes
    if (this.getAthletes().length === 0) {
      this.createSampleUsers()
      this.createSampleAthletes()
      this.createSampleAlerts()
      this.createSampleMealPlans()
      this.createSampleFoodEntries()
    }
  }

  private static createSampleUsers(): void {
    const sampleUsers: User[] = [
      {
        id: generateId(),
        email: 'admin@ergosanitas.com',
        password: 'admin123', // En producción debería estar hasheado
        fullName: 'Administrador Sistema',
        role: 'admin',
        isActive: true,
        createdAt: new Date().toISOString(),
        profile: {
          phone: '+57 300 123 4567',
          specialization: 'Administración de Sistemas'
        }
      },
      {
        id: generateId(),
        email: 'nutricionista@ergosanitas.com',
        password: 'nutri123',
        fullName: 'Dra. Ana Nutricionista',
        role: 'nutricionista',
        isActive: true,
        createdAt: new Date().toISOString(),
        profile: {
          phone: '+57 300 234 5678',
          specialization: 'Nutrición Deportiva',
          license: 'CN-12345'
        }
      },
      {
        id: generateId(),
        email: 'paciente@ergosanitas.com',
        password: 'paciente123',
        fullName: 'Carlos Rodríguez',
        role: 'patient',
        isActive: true,
        createdAt: new Date().toISOString(),
        profile: {
          phone: '+57 300 345 6789'
        }
      }
    ]

    sampleUsers.forEach(user => this.saveUser(user))
  }

  private static createSampleAthletes(): void {
    const sampleAthletes: Athlete[] = [
      {
        id: generateId(),
        fullName: 'Carlos Rodríguez',
        birthDate: '2011-03-15',
        age: 12,
        gender: 'male',
        club: 'Club Deportivo Juvenil',
        position: 'Mediocampista',
        category: '9-13',
        evaluationDate: '2024-01-15',
        nutritionalStatus: 'normal',
        lastEvaluation: '2024-01-15',
        anthropometry: {
          height: 150,
          weight: 45,
          bmi: 20.0,
          bodyFatPercentage: 12,
          percentiles: {
            heightPercentile: 75,
            weightPercentile: 70,
            bmiPercentile: 65
          }
        },
        contactInfo: {
          phone: '+57 300 123 4567',
          email: 'carlos.rodriguez@email.com',
          emergencyContact: 'María Rodríguez',
          emergencyPhone: '+57 300 123 4568'
        }
      },
      {
        id: generateId(),
        fullName: 'María Fernández',
        birthDate: '2008-07-22',
        age: 15,
        gender: 'female',
        club: 'Academia Fútbol Femenino',
        position: 'Delantera',
        category: '14-18',
        evaluationDate: '2024-01-10',
        nutritionalStatus: 'warning',
        lastEvaluation: '2024-01-10',
        anthropometry: {
          height: 165,
          weight: 52,
          bmi: 19.1,
          bodyFatPercentage: 18,
          percentiles: {
            heightPercentile: 80,
            weightPercentile: 60,
            bmiPercentile: 45
          }
        },
        contactInfo: {
          phone: '+57 300 234 5678',
          email: 'maria.fernandez@email.com',
          emergencyContact: 'José Fernández',
          emergencyPhone: '+57 300 234 5679'
        }
      },
      {
        id: generateId(),
        fullName: 'Javier López',
        birthDate: '2015-11-08',
        age: 8,
        gender: 'male',
        club: 'Escuela de Fútbol Infantil',
        position: 'Defensa',
        category: '5-8',
        evaluationDate: '2024-01-05',
        nutritionalStatus: 'normal',
        lastEvaluation: '2024-01-05',
        anthropometry: {
          height: 125,
          weight: 28,
          bmi: 17.9,
          bodyFatPercentage: 15,
          percentiles: {
            heightPercentile: 70,
            weightPercentile: 65,
            bmiPercentile: 60
          }
        }
      }
    ]

    sampleAthletes.forEach(athlete => this.saveAthlete(athlete))
  }

  private static createSampleAlerts(): void {
    const athletes = this.getAthletes()
    if (athletes.length === 0) return

    const sampleAlerts: NutritionalAlert[] = [
      {
        id: generateId(),
        athleteId: athletes[1].id, // María Fernández
        type: 'dietary',
        severity: 'medium',
        message: 'Ingesta calórica insuficiente para el nivel de actividad',
        recommendations: [
          'Aumentar frecuencia de comidas',
          'Incluir snacks nutritivos',
          'Consulta con nutricionista'
        ],
        createdDate: new Date().toISOString(),
        resolved: false
      }
    ]

    sampleAlerts.forEach(alert => this.saveAlert(alert))
  }

  private static createSampleMealPlans(): void {
    const athletes = this.getAthletes()
    if (athletes.length === 0) return

    const sampleMealPlans: MealPlan[] = [
      {
        id: generateId(),
        athleteId: athletes[0].id, // Carlos Rodríguez
        name: 'Plan Nutricional - Temporada Competitiva',
        description: 'Plan alimenticio diseñado para mejorar rendimiento durante la temporada de competencias',
        createdDate: new Date().toISOString(),
        startDate: new Date().toISOString().split('T')[0],
        status: 'active',
        createdBy: 'Dra. Ana Nutricionista',
        nutritionalGoals: {
          dailyCalories: 2200,
          proteinPercentage: 20,
          carbsPercentage: 55,
          fatsPercentage: 25,
          fiberGoal: 25,
          hydrationGoal: 2.5
        },
        weeklyPlan: {
          monday: {
            meals: [
              {
                id: generateId(),
                name: 'Desayuno Energético',
                type: 'desayuno',
                foods: [],
                scheduledTime: '07:00',
                instructions: 'Consumir 30 minutos antes del entrenamiento',
                nutritionalSummary: {
                  totalCalories: 450,
                  totalProtein: 18,
                  totalCarbs: 65,
                  totalFats: 12,
                  totalFiber: 8
                }
              }
            ],
            notes: 'Día de entrenamiento intenso'
          }
        },
        restrictions: {
          allergies: [],
          intolerances: [],
          dietaryPreferences: [],
          medicalRestrictions: []
        }
      }
    ]

    sampleMealPlans.forEach(plan => this.saveMealPlan(plan))
  }

  private static createSampleFoodEntries(): void {
    const athletes = this.getAthletes()
    if (athletes.length === 0) return

    const today = new Date().toISOString().split('T')[0]
    const sampleEntries: FoodEntry[] = [
      {
        id: generateId(),
        foodId: 'food-1',
        quantity: 150,
        mealType: 'desayuno',
        date: today,
        athleteId: athletes[0].id,
        notes: 'Desayuno completo'
      },
      {
        id: generateId(),
        foodId: 'food-2',
        quantity: 200,
        mealType: 'almuerzo',
        date: today,
        athleteId: athletes[0].id,
        notes: 'Almuerzo post-entrenamiento'
      }
    ]

    sampleEntries.forEach(entry => this.saveFoodEntry(entry))
  }
}

// Hook personalizado para usar el almacenamiento de datos en React
export function useDataStorage() {
  return {
    // Usuarios y autenticación
    getUsers: DataStorage.getUsers,
    saveUser: DataStorage.saveUser,
    getUserByEmail: DataStorage.getUserByEmail,
    getUserById: DataStorage.getUserById,
    getCurrentUser: DataStorage.getCurrentUser,
    setCurrentUser: DataStorage.setCurrentUser,
    updateUserLastLogin: DataStorage.updateUserLastLogin,
    
    // Atletas
    getAthletes: DataStorage.getAthletes,
    saveAthlete: DataStorage.saveAthlete,
    getAthleteById: DataStorage.getAthleteById,
    deleteAthlete: DataStorage.deleteAthlete,
    
    // Evaluaciones
    getEvaluations: DataStorage.getEvaluations,
    saveEvaluation: DataStorage.saveEvaluation,
    getEvaluationsByAthleteId: DataStorage.getEvaluationsByAthleteId,
    
    // Planes de tratamiento
    getTreatmentPlans: DataStorage.getTreatmentPlans,
    saveTreatmentPlan: DataStorage.saveTreatmentPlan,
    getTreatmentPlansByAthleteId: DataStorage.getTreatmentPlansByAthleteId,
    
    // Alertas
    getAlerts: DataStorage.getAlerts,
    saveAlert: DataStorage.saveAlert,
    getActiveAlerts: DataStorage.getActiveAlerts,
    getAlertsByAthleteId: DataStorage.getAlertsByAthleteId,
    resolveAlert: DataStorage.resolveAlert,
    
    // Reportes
    getReports: DataStorage.getReports,
    saveReport: DataStorage.saveReport,
    
    // Planes alimenticios
    getMealPlans: DataStorage.getMealPlans,
    saveMealPlan: DataStorage.saveMealPlan,
    getMealPlanById: DataStorage.getMealPlanById,
    getMealPlansByAthleteId: DataStorage.getMealPlansByAthleteId,
    getActiveMealPlanByAthleteId: DataStorage.getActiveMealPlanByAthleteId,
    deleteMealPlan: DataStorage.deleteMealPlan,
    
    // Recordatorios
    getMealReminders: DataStorage.getMealReminders,
    saveMealReminder: DataStorage.saveMealReminder,
    getMealRemindersByAthleteId: DataStorage.getMealRemindersByAthleteId,
    getMealRemindersByMealPlanId: DataStorage.getMealRemindersByMealPlanId,
    getActiveMealReminders: DataStorage.getActiveMealReminders,
    deleteMealReminder: DataStorage.deleteMealReminder,
    
    // Seguimiento diario
    getDailyTracking: DataStorage.getDailyTracking,
    saveDailyTracking: DataStorage.saveDailyTracking,
    getDailyTrackingByAthleteId: DataStorage.getDailyTrackingByAthleteId,
    getDailyTrackingByMealPlanId: DataStorage.getDailyTrackingByMealPlanId,
    getDailyTrackingByDate: DataStorage.getDailyTrackingByDate,
    deleteDailyTracking: DataStorage.deleteDailyTracking,
    
    // Análisis nutricional
    getNutritionalAnalyses: DataStorage.getNutritionalAnalyses,
    saveNutritionalAnalysis: DataStorage.saveNutritionalAnalysis,
    getNutritionalAnalysisByMealPlanId: DataStorage.getNutritionalAnalysisByMealPlanId,
    getLatestNutritionalAnalysis: DataStorage.getLatestNutritionalAnalysis,
    deleteNutritionalAnalysis: DataStorage.deleteNutritionalAnalysis,
    
    // Seguimiento nutricional
    getFoodEntries: DataStorage.getFoodEntries,
    saveFoodEntry: DataStorage.saveFoodEntry,
    getFoodEntriesByAthleteId: DataStorage.getFoodEntriesByAthleteId,
    getFoodEntriesByDate: DataStorage.getFoodEntriesByDate,
    getFoodEntriesByDateRange: DataStorage.getFoodEntriesByDateRange,
    deleteFoodEntry: DataStorage.deleteFoodEntry,
    
    // Utilidades
    exportData: DataStorage.exportData,
    importData: DataStorage.importData,
    clearAllData: DataStorage.clearAllData,
    getStorageInfo: DataStorage.getStorageInfo,
    initializeSampleData: DataStorage.initializeSampleData
  }
}
