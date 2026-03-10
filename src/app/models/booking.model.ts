export interface Booking {
  id?: string;
  packageId: string;
  customerName: string;
  email: string;
  phone: string;
  travelDate: string;
  numberOfTravelers: number;
  totalPrice: number;
}
