import React from 'react'
import {Check,X} from 'lucide-react'
import { motion } from "framer-motion";

const Pricing = () => {
    const paymentSection=[
        {
            paymentType:'free',
            paymentDescription: 'Ideal for individuals who need quick access to basic features',
            price:0,
            buttonLink:'#',
            enjoyablePrivilages:[
                '20,000+ of PNG & SVG graphics',
                'Access to 100 million stock images'
            ],
            unenjoyablePrivilages:[
                'upload custom icons and fonts',
                'unlimited sharing',
                'upload graphics & video in up to 4k',
                'unlimited projects',
                'instant access to our design system',
                'create teams to collaborate on designs'
            ]

        },
        {
            paymentType:'pro',
            paymentDescription: 'Ideal for individuals who need advanced features and tools for client work',
            price:25,
            buttonLink:'#',
            enjoyablePrivilages:[
                '20,000+ of PNG & SVG graphics',
                'Access to 100 million stock images',
                'upload custom icons and fonts',
                'unlimited sharing',
                'upload graphics & video in up to 4k',
                'unlimited projects',
            ],
            unenjoyablePrivilages:[
                'instant access to our design system',
                'create teams to collaborate on designs'
            ]

        },
        {
            paymentType:'team',
            paymentDescription: 'Ideal for individuals who need personalized services and security for large teams',
            price:100,
            buttonLink:'#',
            enjoyablePrivilages:[
                '20,000+ of PNG & SVG graphics',
                'Access to 100 million stock images',
                'upload custom icons and fonts',
                'unlimited sharing',
                'upload graphics & video in up to 4k',
                'unlimited projects',
                'instant access to our design system',
                'create teams to collaborate on designs'
            ],
            unenjoyablePrivilages:[]

        }
    ]
  return (
    <div>
        <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-16 px-6 max-w-6xl mx-auto"
      >
        <div class="pricing-header">
        <h1>Simple Pricing for Getting Things Done</h1>
        <h3>Start free, upgrade as your workflow grows.</h3>
    </div>

        <div className='payment-section'>
            {paymentSection.map((payment,index)=>{
                return(
                <div key={index} className='individual-payment-section'>
                    <h2>{payment.paymentType}</h2>
                    <p>{payment.paymentDescription}</p>
                    <h1>${payment.price}<span>/month</span></h1>
                    <a href={payment.buttonLink}>
                    <button>Get started Now</button>
                    </a>
                      <ul>
                        {payment.enjoyablePrivilages.map((privilege, idx) => (
                        <li key={idx}>
                            <Check className='tick' /> {privilege}
                        </li>
                        ))}
                    </ul>
                    <ul>
                        {payment.unenjoyablePrivilages.map((unenjoyable,idx)=>{
                            return(
                            <li key={idx}><X className='tick'/>{unenjoyable}
                            </li>
                            )
                        })}
                    </ul>
                    

                </div>
                )

            })}
        </div>
            </motion.section>
    </div>
  )
}

export default Pricing