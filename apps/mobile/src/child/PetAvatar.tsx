import React from 'react';
import { Image, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import type { ChildWorldState, PetSpecies } from '../../../../packages/core/src/child';
import { childAccessories, childHats, childPets } from '../../../../packages/core/src/child';

const sources:Record<PetSpecies,ImageSourcePropType>={ossi:require('../../assets/ossi.png'),capybara:require('../../assets/pets/capybara.png'),rabbit:require('../../assets/pets/rabbit.png'),jaguar:require('../../assets/pets/jaguar.png')};
// Anchors are relative to each transparent square asset, so the ornament rests on the crown.
const anchors:Record<PetSpecies,{left:number;top:number;width:number;angle:string;pinY:number;bagY:number}>={
 ossi:{left:.275,top:.015,width:.44,angle:'-12deg',pinY:.565,bagY:.67},
 capybara:{left:.305,top:.015,width:.43,angle:'-5deg',pinY:.575,bagY:.68},
 rabbit:{left:.31,top:.165,width:.40,angle:'-7deg',pinY:.645,bagY:.735},
 jaguar:{left:.295,top:.005,width:.43,angle:'-5deg',pinY:.56,bagY:.67},
};
function Flower({size,color='#E8B7A8'}:{size:number;color?:string}){return <View style={{width:size,height:size}}>{[0,72,144,216,288].map(angle=><View key={angle} style={{position:'absolute',left:size*.34,top:size*.05,width:size*.34,height:size*.53,borderRadius:size*.25,backgroundColor:color,transform:[{translateY:size*.2},{rotate:`${angle}deg`},{translateY:-size*.2}]}}/>)}<View style={{position:'absolute',left:size*.35,top:size*.35,width:size*.3,height:size*.3,borderRadius:size*.2,backgroundColor:'#E6C36E',borderWidth:Math.max(.5,size*.025),borderColor:'#D0AB58'}}/></View>}
function Hat({id,width}:{id:string;width:number}){
 const height=width*.43;
 if(id==='none')return null;
 if(id==='flower')return <View style={{width,height}}><View style={{position:'absolute',top:height*.65,left:width*.04,width:width*.90,height:height*.14,borderRadius:height*.1,backgroundColor:'#8CB58E'}}/>{[0,.19,.38,.57,.76].map((left,index)=><View key={left} style={{position:'absolute',left:width*left,top:height*(index%2?.2:0)}}><Flower size={width*.24} color={index%2?'#F3D5B1':'#EABAAE'}/></View>)}</View>;
 if(id==='leaf')return <View style={{width,height}}><View style={{position:'absolute',left:width*.12,top:height*.1,width:width*.65,height:height*.76,borderTopLeftRadius:width*.35,borderTopRightRadius:width*.35,borderBottomLeftRadius:height*.1,borderBottomRightRadius:height*.1,backgroundColor:'#7DAE88',borderWidth:1,borderColor:'#608E6A'}}/><View style={{position:'absolute',left:width*.04,top:height*.72,width:width*.90,height:height*.20,borderRadius:height*.1,backgroundColor:'#5A8B69',transform:[{rotate:'-3deg'}]}}/><View style={{position:'absolute',left:width*.44,top:-height*.12,width:width*.32,height:height*.60,borderTopLeftRadius:width*.3,borderBottomRightRadius:width*.3,backgroundColor:'#B8D7A5',borderWidth:1,borderColor:'#80AA75',transform:[{rotate:'24deg'}]}}/></View>;
 if(id==='beanie')return <View style={{width,height:height*1.25}}><View style={{position:'absolute',left:width*.15,top:0,width:width*.64,height:height,borderTopLeftRadius:width*.35,borderTopRightRadius:width*.35,borderBottomLeftRadius:height*.12,borderBottomRightRadius:height*.12,backgroundColor:'#99C7B5',borderWidth:1,borderColor:'#77AD97'}}/><View style={{position:'absolute',left:width*.12,top:height*.73,width:width*.7,height:height*.3,borderRadius:height*.1,backgroundColor:'#70A991',borderWidth:1,borderColor:'#588F78'}}/>{[.27,.42,.57,.72].map(left=><View key={left} style={{position:'absolute',left:width*left,top:height*.10,width:1,height:height*.65,backgroundColor:'#B5DBCB'}}/>)}<View style={{position:'absolute',left:width*.43,top:-height*.18,width:width*.18,height:width*.18,borderRadius:width*.09,backgroundColor:'#D9EBCF',borderWidth:1,borderColor:'#96BE9D'}}/></View>;
 return <View style={{width,height:height*1.1}}><View style={{position:'absolute',left:width*.17,top:height*.02,width:width*.62,height:height*.86,borderTopLeftRadius:width*.22,borderTopRightRadius:width*.22,borderBottomLeftRadius:height*.08,borderBottomRightRadius:height*.08,backgroundColor:'#DDC58D',borderWidth:1,borderColor:'#BAA06B'}}/><View style={{position:'absolute',left:width*.18,top:height*.55,width:width*.61,height:height*.17,backgroundColor:'#8AAB82'}}/><View style={{position:'absolute',top:height*.76,left:0,width,height:height*.24,borderRadius:width*.12,backgroundColor:'#E9D49F',borderWidth:1,borderColor:'#C5AE77'}}/></View>;
}
function Accessory({id,size}:{id:string;size:number}){
 if(id==='none')return null;
 if(id==='flower')return <Flower size={size}/>;
 if(id==='satchel')return <View style={{width:size,height:size*1.15}}><View style={{position:'absolute',left:size*.28,top:0,width:size*.42,height:size*.3,borderWidth:size*.07,borderColor:'#BFA06A',borderRadius:size*.11}}/><View style={{position:'absolute',top:size*.19,width:size,height:size*.82,borderRadius:size*.14,backgroundColor:'#C8AC7D',borderWidth:1,borderColor:'#A68B5E'}}/><View style={{position:'absolute',top:size*.2,left:1,right:1,height:size*.36,backgroundColor:'#E4CEA5',borderRadius:size*.13,borderBottomWidth:1,borderColor:'#BFA16B'}}/><View style={{position:'absolute',top:size*.48,left:size*.43,width:size*.14,height:size*.16,borderRadius:2,backgroundColor:'#9A825C'}}/></View>;
 return <View style={{width:size,height:size,backgroundColor:'#FAE9AC',borderRadius:size*.5,borderWidth:1,borderColor:'#D5BA72',alignItems:'center',justifyContent:'center'}}><View style={{width:size*.46,height:size*.46,backgroundColor:'#E5BB58',transform:[{rotate:'45deg'}],borderRadius:size*.07}}/><View style={{position:'absolute',width:size*.44,height:size*.44,backgroundColor:'#E5BB58',borderRadius:size*.07}}/><View style={{position:'absolute',width:size*.15,height:size*.15,backgroundColor:'#FFF6D5',borderRadius:size*.1}}/></View>;
}
export function PetAvatar({pet,size=210,celebrating=false}:{pet:ChildWorldState['pet'];size?:number;celebrating?:boolean}){
 const species=sources[pet.species]?pet.species:'ossi';const anchor=anchors[species];const dimension=Math.min(420,Math.max(48,Number.isFinite(size)?size:210));
 const hat=childHats.find(item=>item.id===pet.hat),accessory=childAccessories.find(item=>item.id===pet.accessory);const animal=childPets.find(item=>item.id===species)!.animal;
 const label=`${pet.nickname||animal}, ${animal}, kimono branco e faixa branca na cintura${hat&&hat.id!=='none'?`, chapéu ${hat.name}`:''}${accessory&&accessory.id!=='none'?`, ${accessory.name}`:''}`;
 return <View pointerEvents="none" accessible accessibilityRole="image" accessibilityLabel={label} style={{width:dimension,height:dimension,position:'relative',flexShrink:0}}>
  <Image source={sources[species]} fadeDuration={0} accessible={false} resizeMode="contain" style={{width:dimension,height:dimension}}/>
  {pet.hat!=='none'&&<View style={{position:'absolute',left:dimension*anchor.left,top:dimension*anchor.top,width:dimension*anchor.width,height:dimension*.23,transform:[{rotate:anchor.angle}]}}><Hat id={hat?.id||'none'} width={dimension*anchor.width}/></View>}
  {pet.accessory!=='none'&&<View style={{position:'absolute',left:dimension*(pet.accessory==='satchel'?.655:.605),top:dimension*(pet.accessory==='satchel'?anchor.bagY:anchor.pinY)}}><Accessory id={accessory?.id||'none'} size={dimension*(pet.accessory==='satchel'?.14:.095)}/></View>}
  {celebrating&&<>{[{left:.14,top:.28,color:'#E7C56F'},{left:.79,top:.13,color:'#B6D1A6'},{left:.84,top:.57,color:'#E9B9A2'}].map((dot,index)=><View key={index} style={{position:'absolute',left:dimension*dot.left,top:dimension*dot.top,width:dimension*.025,height:dimension*.025,backgroundColor:dot.color,borderRadius:dimension*.02,transform:[{rotate:'45deg'}]}}/>)}</>}
 </View>;
}

