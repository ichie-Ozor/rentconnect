import React from 'react'
import Front from './Front.js'
import Swipper from './Swipper.js'
import Item from './Item.js'
import About from './About.js'
import Contact from './Contact.js'
import Menu from './Menu.js'

function Home() {
    return (
        <div>
            <Front />
            <Swipper />
            <Item />
            <Menu />
            <About />
            <Contact />
        </div>
    )
}

export default Home
