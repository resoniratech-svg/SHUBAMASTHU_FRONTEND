export type DeliveryStatus =
  | 'unassigned'
  | 'assigned'
  | 'picked_up'
  | 'in_transit'
  | 'out_for_delivery'
  | 'delivered'
  | 'failed';

export interface DeliveryStaff {
  id: string;
  name: string;
  phone: string;
  vehicleNumber?: string;
  isAvailable: boolean;
}

export interface DeliveryTrackingEvent {
  status: DeliveryStatus;
  message: string;
  location?: string;
  timestamp: string;
}

export interface Delivery {
  id: string;
  orderId: string;
  assignedStaffId?: string;
  trackingNumber?: string;
  status: DeliveryStatus;
  estimatedDeliveryDate?: string;
  events: DeliveryTrackingEvent[];
}
