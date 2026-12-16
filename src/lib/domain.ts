import type { MenuItem } from './menu';
export type Customer={name:string;phone:string};
export type Table={number:number;seats:number};
export type BookingStatus='requested'|'confirmed'|'cancelled';
export type Slot={date:string;time:string;guests:number;table:Table};
export type OrderItem={menuItem:MenuItem;quantity:number;subtotal:number};
export type PreOrder={items:OrderItem[];total:number;kitchenStart:string};
export type Booking=Slot & {id:string;customer:Customer;status:BookingStatus;preOrder?:PreOrder};
export type Occupancy=Pick<Booking,'date'|'time'|'table'|'status'>;
export const tables:Table[]=[
 {number:1,seats:2},{number:2,seats:2},{number:3,seats:6},
 {number:4,seats:4},{number:5,seats:4},{number:6,seats:8},
];
export const reservationMinutes=90;
const minute=60_000;
const tzOffset=5*60*minute; // Tashkent UTC+05:00; no DST.
export function dateAtTashkent(now=Date.now()){return new Date(now+tzOffset).toISOString().slice(0,10);}
export function slotTime(date:string,time:string):number{
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^\d{2}:\d{2}$/.test(time))return NaN;
 const stamp=Date.parse(date+'T'+time+':00+05:00');
 if(!Number.isFinite(stamp))return NaN;
 const local=new Date(stamp+tzOffset).toISOString();
 return local.slice(0,10)===date&&local.slice(11,16)===time?stamp:NaN;
}
export function upcomingFriday(now=Date.now()):string{
 const d=new Date(dateAtTashkent(now)+'T00:00:00Z');
 d.setUTCDate(d.getUTCDate()+((5-d.getUTCDay()+7)%7));
 if(slotTime(d.toISOString().slice(0,10),'19:00')-now<2*60*minute)d.setUTCDate(d.getUTCDate()+7);
 return d.toISOString().slice(0,10);
}
export function validSlot(date:string,time:string,guests:number,now=Date.now()):string|null{
 const stamp=slotTime(date,time);
 if(!Number.isFinite(stamp))return 'Enter a valid date and time (YYYY-MM-DD, HH:MM).';
 if(stamp<=now)return 'Choose a future reservation time.';
 if(!Number.isInteger(guests)||guests<1||guests>8)return 'Choose between 1 and 8 guests.';
 const [h,m]=time.split(':').map(Number);
 if(h*60+m<11*60||h*60+m>21*60+30||m%30!==0)return 'Choose a half-hour start between 11:00 and 21:30.';
 return null;
}
export function demoReservations(now=Date.now()):Occupancy[]{
 // A fully occupied lunch slot on the next Friday makes the alternative-time scenario reproducible.
 return tables.map(table=>({table,date:upcomingFriday(now),time:'12:00',status:'confirmed'}));
}
export function findFreeTable(date:string,time:string,guests:number,reservations:Occupancy[],now=Date.now()):Table|undefined{
 if(validSlot(date,time,guests,now))return undefined;
 const start=slotTime(date,time);
 const end=start+reservationMinutes*minute;
 return [...tables].sort((a,b)=>a.seats-b.seats||a.number-b.number).find(table=>
  table.seats>=guests&&!reservations.some(b=>{
   if(b.status==='cancelled'||b.table.number!==table.number)return false;
   const other=slotTime(b.date,b.time);
   return start<other+reservationMinutes*minute&&other<end;
  }));
}
export function suggestSlot(date:string,time:string,guests:number,reservations:Occupancy[],now=Date.now()):{date:string;time:string}|undefined{
 const start=slotTime(date,time);
 if(!Number.isFinite(start))return;
 // Search next half-hour starts, extending up to the following seven days.
 for(let i=1;i<=7*48;i++){
  const local=new Date(start+i*30*minute+tzOffset).toISOString();
  const date=local.slice(0,10),time=local.slice(11,16);
  if(findFreeTable(date,time,guests,reservations,now))return {date,time};
 }
}
export function formatDate(date:string){const stamp=slotTime(date,'12:00');return Number.isFinite(stamp)?new Date(stamp+tzOffset).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):date;}
