
import { HeartIcon, ScissorsIcon, ShieldCheckIcon, SparklesIcon, StarIcon } from 'lucide-react'
import { motion} from 'framer-motion'
import aboutImage from '../assets/about.png'


const About = () => {

const values = [
    {icon:ShieldCheckIcon , title:'Hygine First', desc:'lorem50'},
    {icon: SparklesIcon, title:'Quality Excelelnce' , desc:'lorem50'},
     {icon:HeartIcon , title:'Client Care', desc:'lorem50'},
    {icon: StarIcon, title:'Artistic Mastery' , desc:'lorem50'},


]


  return (
    <section id='about' className='relative min-h-screen overflow-hidden py-12 px-4 bg-pink-950'>
       <div className='absolute inset-0 bg-inner-tp-b from-rose-900 via-pinl-800 to-rose-950'/>
           <div className='absolute  inset-0 overflow-hidden pointer-events-none '>
{ [...Array(8).map((_,i) => {
     const icons=[ScissorsIcon, HeartIcon , HeartIcon , StarIcon]
     const icon = icons[i%icons.length]
     const left=`${10+ (i%4) * 25}%`;
     const top = `${15+ Math.floor(i / 4) * 35}%`;
     return(
        <motion.div key={i}
        className='absolute text-pink-300'
        style={{left, top}}
        animation ={{y:[0,-20,0], 
        rotate: [0,180,360],
        scale:[1,1.1,1]
        }}
        transition= {{ duration: 4+ ( i % 3 ),
        repeat: Infinity , ease: 'linear',
        delay: i * 0.2
        }}
        >
        <Icon className='w-8 h-8' />


        </motion.div>
     )
}) ]}
           </div>


<div className='relative z-10 max-w-6xl mx-auto mt-6 lg:ml-24'>

  <motion.div  initial={{opacity : 0, y:30 }}
  whileInView={{opacity: 0 , y: 30}}
  viewport={{once: true}}
  transition={{duration: 0.6}}
  className='text-center mb-12'
   >
   <div className='inline-flex items-center gap-2 px-4 py-2 rounded-4xl bg-white/5 backdrop-blur-sm border-pink-400 '>
   <SparklesIcon  className='w-4 h-4 text-pink-200'/>
   <span>Our Story </span>
   </div>
    <h2 className='text-4xl md:text-5xl font-bold text-white mb-4 '>About <span className='text-transparent bg-linear-to-r from-pink-300 to-rose-400'>Us</span></h2>
    <p className='text-gray-200 text-lg max-w-xl mx-auto'>lorem50</p>
  </motion.div>

<div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center '>

<motion.div 
  initial={{opacity : 0, x:-30 }}
  whileInView={{opacity: 1 , x:0}}
  viewport={{ once: true}}
  transition={{ duration: 0.6}}
  className='flex justify-center lg:justify-end '>

  <div className='relative'> 
     <div className='w-80 h-80 md:h-96 md:w-96 rounded-full overflow-hidden border-4 border-pink-300/20 shadow-2xl'>
          <img src={aboutImage} alt='about image' 
            className='w-full h-full object-contain'
          />

          </div>

          <motion.div className='absolute -top-6 -right-4 w-16 h-16 bg-pink-500/10 border-pink-300/20 flex items-center rounded-full  justify-center'
          animate={{rotate:[0,360]}}
          transition={{duration:20, repeat:Infinity , ease: 'linear'}}
          >

             <SparklesIcon className='w-6 h-6 text-pink-300 '/>

          </motion.div>

          <motion.div className='absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-rose-500/10 border border-rose-300/20 flex items-center justify-center '
             animate={{rotate:[360,0]}}
          transition={{duration:25, repeat:Infinity , ease: 'linear'}}
          >
          <HeartIcon className='w-6 h-6 text-rose-300 ' />
          </motion.div>
  </div>

</motion.div>


{/* text content  */}

<motion.div initial ={{opacity:1,x:30 }}
whileInView={{opacity:1 , x: 0}}
viewport={{once:true}}
transition={{duration:0.6 , delay: 0.2}}
className='space-y-6'
>
<h3 className='text-3xl text-white font-bold'>
Crafting Beauty Since <span>2018</span>
</h3>
<div className='space-y-4 text-gray-200 '>

<p>
orem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
</p>
<p>
orem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
</p>

<p>
orem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
</p>

</div>

<div className='grid grid-cols-2 gap-4 pt-4'>
{values.map((value, index) =>(
    <div key={index} 
    className='flex items-start gap-3'>
    <div className='w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center '>
    <value.icon
      className='w-5 h-5 text-pink-300 '
    />
    </div>
<div>
  <h4 className='text-white font-medium mb-1'>
   {value.title}
  </h4>
  <p className='text-gray-300 text-sm'>{value.desc}</p>
</div>

    </div>
))}

</div>
</motion.div>

</div>


</div>



     
      
    </section>
  )
}

export default About
