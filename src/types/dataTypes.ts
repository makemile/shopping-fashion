export interface Data {
  images?: string[];
  category: {
    title: string;
    id: number;
    image: string;
    name: string;
  };
  id: number;
  description: string;
  price: number;
  title: string;
}

export interface Product extends Data {
  images: any;
  count?: number;
}

export interface CardUIProps {
  title: string;
  images: string | string[];
  category: string;
  price: number;
  showProduct: (item: Data) => void;
  item: Data;
  id: number;
}

export interface OrdersCardProps {
  count?: number;
  price?: number | string;
  title?: string;
  id?: number | string;
  isSuccess?: boolean;
  images?: string;
  HandleDelete?: (id: number | string) => void;
}

export interface Sekeleton {}

export interface HomeProps {
  initialProducts: Data[];
  category?: string;
}

export interface SignInFormValues {
  name?: string;
  email?: string;
  password?: string;
}

export interface CheckoutItem {
  title: string;
  price: number;
  quantity?: number;
  images?: string;
}