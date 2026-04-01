import { RegistrationLike } from '../types/entities'

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080'

export const emptyRegistration: RegistrationLike = {
  userName: '',
  lastName: '',
  firstName: '',
  email: '',
  phoneNr: '',
  password: '',
  street: '',
  houseNr: '',
  zipCode: '',
  city: '',
  country: '',
}
