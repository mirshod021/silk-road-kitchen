import React, {createContext,useContext,useState} from 'react';
import type {Slot,Booking} from './domain';
type Store={selected:Slot|null;setSelected:(slot:Slot|null)=>void;bookings:Booking[];setBookings:React.Dispatch<React.SetStateAction<Booking[]>>};
const Context=createContext<Store|null>(null);
export function StoreProvider({children}:{children:React.ReactNode}){
 const [selected,setSelected]=useState<Slot|null>(null);
 const [bookings,setBookings]=useState<Booking[]>([]);
 return <Context.Provider value={{selected,setSelected,bookings,setBookings}}>{children}</Context.Provider>;
}
export function useStore(){const value=useContext(Context);if(!value)throw new Error('Missing StoreProvider');return value;}
