export type Id = string

export interface RegistrationLike {
  id?: Id
  userName: string
  lastName: string
  firstName: string
  email: string
  phoneNr: string
  password: string
  street: string
  houseNr: string
  zipCode: string
  city: string
  country: string
}

export interface Course {
  id?: Id
  title: string
  description: string
  ects: number
  courseType: string
  examType: string
  teacher?: { id?: Id; firstName?: string; lastName?: string; userName?: string }
}

export type Page = 'home' | 'users' | 'teachers' | 'courses' | 'imprint'
