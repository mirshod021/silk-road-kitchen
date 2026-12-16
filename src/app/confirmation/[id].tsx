import {Text,View,StyleSheet} from 'react-native';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {Screen,Card,Button,Money} from '../../components/ui';
import {useStore} from '../../lib/store';
import {formatDate,kitchenTicket,displayKitchenTime} from '../../lib/domain';
import {colors} from '../../lib/theme';
export default function Confirmation(){
 const {id}=useLocalSearchParams<{id:string}>();const router=useRouter();
 const {bookings}=useStore();const booking=bookings.find(b=>b.id===id);
 if(!booking)return <Screen title="Booking not found"><Button label="View my bookings" onPress={()=>router.replace('/bookings')}/></Screen>;
 const ticket=booking.status==='confirmed'&&booking.preOrder?kitchenTicket(booking.preOrder):undefined;
 return <Screen>
  <View style={s.hero}><View style={s.check}><Text style={s.checkText}>{booking.status==='cancelled'?'×':'✓'}</Text></View><Text style={s.title}>{booking.status==='cancelled'?'Booking cancelled':'Booking confirmed'}</Text><Text style={s.number}>{booking.id}</Text></View>
  <Card>
   <Text style={s.heading}>{formatDate(booking.date)}</Text>
   <Text style={s.body}>{booking.time} · Table {booking.table.number} · {booking.guests} guests</Text>
   <Text style={s.body}>{booking.customer.name}</Text>
   <View style={s.line}/>
   {booking.preOrder?booking.preOrder.items.map(i=><Text key={i.menuItem.id} style={s.body}>{i.menuItem.name} × {i.quantity}</Text>):<Text style={s.body}>Table only</Text>}
   <View style={s.total}><Text style={s.heading}>Total</Text><Money amount={booking.preOrder?.total||0}/></View>
   {ticket&&<Text style={s.kitchen}>Kitchen start: {displayKitchenTime(ticket.start)} · Mock ticket accepted</Text>}
  </Card>
  <Button label="View my bookings" onPress={()=>router.replace('/bookings')}/>
  <Button label="Return to Home" secondary onPress={()=>router.replace('/')}/>
 </Screen>;
}
const s=StyleSheet.create({hero:{alignItems:'center',gap:12,paddingTop:32,paddingBottom:10},check:{width:82,height:82,borderRadius:42,backgroundColor:colors.soft,alignItems:'center',justifyContent:'center'},checkText:{fontSize:45,fontWeight:'700',color:colors.green},title:{fontSize:31,color:colors.green,fontWeight:'800',textAlign:'center'},number:{fontSize:16,fontWeight:'700',color:colors.gold},heading:{fontSize:21,fontWeight:'700',color:colors.green},body:{fontSize:17,lineHeight:24,color:colors.text},line:{height:1,backgroundColor:colors.border},total:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',borderTopWidth:1,borderTopColor:colors.border,paddingTop:12},kitchen:{fontSize:15,lineHeight:21,color:colors.muted}});
