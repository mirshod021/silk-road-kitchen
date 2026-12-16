import React, {createContext,useContext,useEffect,useRef,useState} from 'react';
import {ActivityIndicator,Text,View} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type {Slot,Booking,Cart} from './domain';
import {colors} from './theme';

const storageKey='silk-road-kitchen.bookings.v1';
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
 const [ready,setReady]=useState(false);
 const [storageError,setStorageError]=useState('');
 const lastSaved=useRef('[]');
 const readFailed=useRef(false);
 const writes=useRef(Promise.resolve());

 // Hydrate first; the empty initial list must never overwrite existing history.
 useEffect(()=>{
  let active=true;
  AsyncStorage.getItem(storageKey).then(raw=>{
   if(!active)return;
   if(raw){const list=JSON.parse(raw);if(!Array.isArray(list))throw new Error('Invalid stored bookings');setBookings(list);lastSaved.current=JSON.stringify(list);}
  }).catch(()=>{
   if(active){readFailed.current=true;setStorageError('Saved bookings could not be loaded. Restart the app to retry.');}
  }).finally(()=>{if(active)setReady(true);});
  return ()=>{active=false;};
 },[]);

 // Queue writes in order so a cancellation cannot be overwritten by an older save.
 useEffect(()=>{
  if(!ready||readFailed.current)return;
  const saved=JSON.stringify(bookings);
  if(saved===lastSaved.current)return;
  lastSaved.current=saved;
  writes.current=writes.current.then(()=>AsyncStorage.setItem(storageKey,saved)).then(()=>setStorageError('')).catch(()=>setStorageError('Booking changes could not be saved on this device.'));
 },[bookings,ready]);

 const setQuantity=(id:string,qty:number)=>setCart(c=>{const next={...c};if(qty<=0)delete next[id];else next[id]=Math.min(99,qty);return next;});
 const addDish=(id:string,qty:number)=>setCart(c=>({...c,[id]:Math.min(99,(c[id]||0)+qty)}));
 const clearCart=()=>setCart({});
 if(!ready)return <View style={{flex:1,backgroundColor:colors.background,justifyContent:'center',alignItems:'center',gap:12}}><ActivityIndicator color={colors.green}/><Text style={{color:colors.green}}>Loading bookings…</Text></View>;
 if(readFailed.current)return <View style={{flex:1,backgroundColor:colors.background,justifyContent:'center',padding:28}}><Text style={{color:colors.danger,fontSize:18,textAlign:'center'}}>{storageError}</Text></View>;
 return <Context.Provider value={{selected,setSelected,bookings,setBookings,cart,setQuantity,addDish,clearCart}}>
  {!!storageError&&<Text accessibilityRole="alert" style={{padding:12,backgroundColor:colors.paper,color:colors.danger,textAlign:'center'}}>{storageError}</Text>}
  {children}
 </Context.Provider>;
}
export function useStore(){const value=useContext(Context);if(!value)throw new Error('Missing StoreProvider');return value;}
