import CTAButton from './CTAButton'

const Header = () => (
  <header>
    
      
        <div >
          <img src="./src/assets/images/Vector.png" alt="Vector" />
          <img src="./src/assets/images/Nexin.png" alt="Nexin" />
        </div>
          <nav id='navbar'>
            <a href="#home" >Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#work">How we work</a>
            <a href="#contact">Contact</a>
          </nav>
        <div id ='searchbox' className='flex justify-end items-center flex-space-between gap-4'>
          
          <img src="./src/assets/images/Search icon.png" alt="searchicon" />
          <CTAButton>Get a Quote</CTAButton>
        </div>
        
      
          
    
  </header>
)
export default Header

