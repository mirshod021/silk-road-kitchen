import React, {createContext,useContext,useState} from 'react';
import type {Slot,Booking,Cart} from './domain';
type Store={
 selected:Slot|null;setSelected:(slot:Slot|null)=>void;
 bookings:Booking[];setBookings:React.Dispatch<React.SetStateAction<Booking[]>>;
 cart:Cart;setQuantity:(id:string,qty:number)=>void;addDish:(id:string,qty:number)=>void;clearCart:()=>void;
};
const Context=createContext<Store|null>(null);
export function StoreProvider({children}:{children:React.ReactNode}){
 const [selected,setSelected]=useState<Slot|null>(null);
 const [bookings,setBookings]=useState<Booking[]>([]);
 const [cart,setCart]=useState<Cart>({});
 const setQuantity=(id:string,qty:number)=>setCart(c=>{const next={...c};if(qty<=0)delete next[id];else next[id]=Math.min(99,qty);return next;});
 const addDish=(id:string,qty:number)=>setCart(c=>({...c,[id]:Math.min(99,(c[id]||0)+qty)}));
 const clearCart=()=>setCart({});
 return <Context.Provider value={{selected,setSelected,bookings,setBookings,cart,setQuantity,addDish,clearCart}}>{children}</Context.Provider>;
}
export function useStore(){const value=useContext(Context);if(!value)throw new Error('Missing StoreProvider');return value;}
