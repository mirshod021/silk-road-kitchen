import {useState,useRef} from 'react';
import {Text,View,Image,Pressable,StyleSheet} from 'react-native';
import {useRouter} from 'expo-router';
import {Screen,Card,Button,Field,Money} from '../components/ui';
import {Quantity} from '../components/quantity';
import {useStore} from '../lib/store';
import {menu} from '../lib/menu';
import {photos} from '../lib/menu-photos';
import {orderItems,orderTotal,createBooking,canPreOrder,demoReservations,formatDate, type OrderItem} from '../lib/domain';
import {colors} from '../lib/theme';
export default function PreOrderScreen(){
 const router=useRouter();
 const {selected,setSelected,bookings,setBookings,cart,setQuantity,clearCart}=useStore();
 const [name,setName]=useState(''),[phone,setPhone]=useState(''),[error,setError]=useState('');
 const submitted=useRef(false);
 if(!selected)return <Screen back title="Pre-order" subtitle="Choose your table before confirming your dishes."><Button label="Book a table" onPress={()=>router.navigate('/book-table')}/></Screen>;
 const items=orderItems(cart,menu);const allowed=canPreOrder(selected);
 const confirm=(food:OrderItem[])=>{
  if(submitted.current)return;
  setError('');
  const id='SRK-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,5).toUpperCase();
  const result=createBooking(selected,{name,phone},food,[...demoReservations(),...bookings],id);
  if(result.error){setError(result.error);return;}
  if(!result.booking)return;
  submitted.current=true;
  setBookings(old=>[result.booking!,...old]);
  clearCart();setSelected(null);
  router.replace({pathname:'/confirmation/[id]',params:{id:result.booking.id}});
 };
 return <Screen back title="Pre-order" subtitle={formatDate(selected.date)+' · '+selected.time+' · '+selected.guests+' guests'}>
  <Card>
   <Text style={s.heading}>Your dishes</Text>
   {items.length===0?<Text style={s.muted}>No dishes selected. Add food or book only a table.</Text>:items.map(item=><View style={s.orderItem} key={item.menuItem.id}>
    <View style={s.row}><Image source={photos[item.menuItem.id]} style={s.thumbnail}/><View style={{flex:1,gap:5}}><Text style={s.name}>{item.menuItem.name}</Text><Money amount={item.subtotal}/></View><Pressable accessibilityRole="button" accessibilityLabel={'Remove '+item.menuItem.name} onPress={()=>setQuantity(item.menuItem.id,0)} style={s.remove}><Text style={s.removeText}>×</Text></Pressable></View>
    <View style={s.itemQuantity}><Quantity name={item.menuItem.name} value={item.quantity} onChange={qty=>setQuantity(item.menuItem.id,qty)}/></View>
   </View>)}
   <Button label="Add more dishes" secondary onPress={()=>router.push('/menu')}/>
   <View style={s.total}><Text style={s.heading}>Total</Text><Money amount={orderTotal(items)}/></View>
  </Card>
  <Card><Text style={s.heading}>Guest details</Text><Field label="Name" placeholder="Your name" value={name} onChangeText={setName} autoComplete="name"/><Field label="Phone" placeholder="+998 90 123 45 67" value={phone} onChangeText={setPhone} keyboardType="phone-pad" autoComplete="tel"/></Card>
  <Text style={allowed?s.muted:s.error}>{allowed?'Pre-orders must be placed at least 2 hours before arrival.':'This slot is too soon for food pre-orders. You can still book just a table.'}</Text>
  {!!error&&<Text accessibilityLiveRegion="polite" style={s.error}>{error}</Text>}
  <Button label="Confirm booking" onPress={()=>confirm(items)} disabled={!!items.length&&!allowed}/>
  {!!items.length&&<Button label="Skip dishes / book only" secondary onPress={()=>confirm([])}/>}
 </Screen>;
}
const s=StyleSheet.create({heading:{fontSize:21,fontWeight:'700',color:colors.green},orderItem:{borderBottomWidth:1,borderBottomColor:colors.border,paddingBottom:10,gap:8},row:{flexDirection:'row',alignItems:'center',gap:12},thumbnail:{width:62,height:62,borderRadius:10},name:{fontSize:18,fontWeight:'700',color:colors.text},itemQuantity:{alignSelf:'flex-end'},total:{borderTopWidth:1,borderTopColor:colors.border,paddingTop:14,flexDirection:'row',justifyContent:'space-between',alignItems:'center'},muted:{fontSize:15,lineHeight:22,color:colors.muted},error:{fontSize:16,fontWeight:'600',color:colors.danger,lineHeight:23},remove:{width:44,height:44,justifyContent:'center',alignItems:'center'},removeText:{fontSize:27,color:colors.danger}});
