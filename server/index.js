import express from 'express'
import cors from 'cors'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const storePath = path.join(__dirname, 'data.json')
const app = express()
app.use(cors())
app.use(express.json())

const names = [
 ['Aarav',24,'Mumbai','Designing things that make everyday life feel a little more magical.'],['Mira',23,'Bengaluru','Collecting books, café corners, and stories from strangers.'],['Kabir',25,'Delhi','Weekend hikes, late night playlists, and really good chai.'],['Ananya',22,'Pune','Trying every pottery class in the city. Currently very lopsided mugs.'],['Ishaan',26,'Hyderabad','Building products by day, finding the best biryani by night.'],['Zoya',24,'Mumbai','Film cameras, ocean air, and making playlists for people.'],['Rohan',23,'Chennai','Runner, amateur cook, professional dog spotter.'],['Tara',25,'Jaipur','Art museums, spontaneous road trips, and slow mornings.'],['Dev',24,'Bengaluru','I will absolutely ask to pet your dog.'],['Meera',23,'Kolkata','Poetry, plants, and finding joy in the little things.'],['Arjun',27,'Delhi','Architect by training, terrible dancer by choice.'],['Naina',22,'Mumbai','Always down for a bookstore date and dessert after.'],['Vihaan',25,'Pune','Learning guitar one wrong chord at a time.'],['Diya',24,'Hyderabad','Sunsets, street food, and unplanned adventures.'],['Reyansh',23,'Bengaluru','Coffee nerd who is trying to become a tea person.'],['Sana',26,'Delhi','Designing a life that has more travel and less scrolling.'],['Aditya',24,'Chennai','Beach volleyball, indie music, and making breakfast.'],['Kiara',22,'Mumbai','My camera roll is 80% sky and 20% food.'],['Neil',25,'Kolkata','Board games, good conversations, and better snacks.'],['Aisha',24,'Jaipur','Dancing is my cardio and my personality.'],['Siddharth',26,'Pune','Hiker, startup person, aspiring home chef.'],['Rhea',23,'Bengaluru','I find the best places by getting a little lost.'],['Kunal',24,'Hyderabad','Books with bent spines and long train journeys.'],['Pihu',25,'Delhi','Here for genuine connection and shared fries.'],['Dhruv',22,'Mumbai','Film photography and walking everywhere.'],['Lavanya',27,'Chennai','Food first, plans second.'],['Yash',23,'Pune','I make a mean filter coffee. Come test that claim.'],['Ira',24,'Kolkata','Museum dates are underrated. Change my mind.'],['Manav',25,'Jaipur','Curious about everything, committed to Sunday naps.'],['Sia',22,'Bengaluru','Making ordinary days feel like little adventures.'],['Om',26,'Mumbai','Cyclist, cook, and aspiring plant parent.'],['Noor',24,'Delhi','Thoughtful conversations over loud places, always.']
]
const interests = [['Design','Art','Coffee'],['Books','Travel','Film'],['Hiking','Music','Food'],['Art','Food','Wellness'],['Startups','Food','Fitness'],['Photography','Music','Travel'],['Running','Cooking','Dogs'],['Art','Travel','Culture'],['Dogs','Coffee','Outdoors'],['Poetry','Plants','Music'],['Architecture','Dance','Travel'],['Books','Food','Film'],['Music','Learning','Coffee'],['Travel','Food','Nature'],['Coffee','Tech','Music'],['Design','Travel','Wellness'],['Sports','Music','Food'],['Photography','Food','Travel'],['Games','Books','Food'],['Dance','Music','Travel'],['Hiking','Cooking','Tech'],['Travel','Books','Nature'],['Books','Travel','Coffee'],['Food','Music','Friends'],['Photography','Film','Walking'],['Food','Travel','Cooking'],['Coffee','Music','Cycling'],['Art','Culture','Books'],['Curiosity','Travel','Food'],['Outdoors','Music','Photography'],['Cycling','Cooking','Plants'],['Books','Conversation','Travel']]
const colors = ['#e6c9b5','#c9d8ce','#e3cfaa','#d8c4dc','#c9d7e7','#e5c0b8','#c7d5b8','#e6d3ba']
const profiles = names.map(([name, age, city, bio], i) => ({ id:`p${i+1}`, name, age, city, bio, interests:interests[i], photo:`https://randomuser.me/api/portraits/${i%2?'women':'men'}/${Math.floor(i/2)+1}.jpg`, tone:colors[i%colors.length], incomingLike:[1,4,7,10,13,18,22,26,30].includes(i) }))
function readStore() {
 try { return JSON.parse(fs.readFileSync(storePath, 'utf8')) } catch { const initial={profiles,swipes:{},matches:{}}; fs.writeFileSync(storePath, JSON.stringify(initial,null,2)); return initial }
}
let db=readStore()
function persist(){ const temporaryPath=`${storePath}.tmp`; fs.writeFileSync(temporaryPath,JSON.stringify(db,null,2)); fs.renameSync(temporaryPath,storePath) }
const USER='demo-user'
app.get(['/feed','/api/feed'],(req,res)=>{ const swiped=new Set(Object.keys(db.swipes[USER]||{})); res.json(db.profiles.filter(p=>!swiped.has(p.id)).map(({incomingLike,...p})=>p)) })
app.post(['/swipe','/api/swipe'],(req,res)=>{
 const {profileId,action}=req.body||{}
 if(!db.profiles.some(p=>p.id===profileId)) return res.status(404).json({error:'Profile not found'})
 if(!['like','pass'].includes(action)) return res.status(400).json({error:'Action must be like or pass'})
 db.swipes[USER] ||= {}
 if(db.swipes[USER][profileId]) return res.status(409).json({error:'This profile has already been swiped on'})
 db.swipes[USER][profileId]=action
 const profile=db.profiles.find(p=>p.id===profileId)
 const matched=action==='like'&&profile.incomingLike
 if(matched){ db.matches[USER] ||= []; if(!db.matches[USER].includes(profileId)) db.matches[USER].push(profileId) }
 persist()
 const {incomingLike,...publicProfile}=profile
 res.json({ok:true,action,matched,match:matched?publicProfile:null})
})
app.get(['/matches','/api/matches'],(req,res)=>{ const ids=new Set(db.matches[USER]||[]); res.json(db.profiles.filter(p=>ids.has(p.id)).map(({incomingLike,...p})=>p)) })
const dist=path.resolve(__dirname,'../dist')
if(fs.existsSync(dist)){app.use(express.static(dist));app.get('*',(req,res)=>res.sendFile(path.join(dist,'index.html')))}
app.listen(3001,()=>console.log('Coy API listening on http://localhost:3001'))
