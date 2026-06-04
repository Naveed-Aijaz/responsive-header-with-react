// import { GiHamburgerMenu } from "react-icons/gi";
// import { ImCross } from "react-icons/im";
// import './Header.scss'
// import { useState } from "react";

// function Header() {
//     const HeaderOptions = [
//         {
//             label: "Home",
//             link: 'https://github.com/'
//         },
//         {
//             label: "About",
//             link: 'https://github.com/'
//         }, {
//             label: "Contact",
//             link: 'https://github.com/'
//         }, {
//             label: "Gallary",
//             link: 'https://github.com/'
//         },
//     ]
//     const [menuOpen, setMenuOpen] = useState(false)

//     return (
//         <div className="header">
//             <h2>Logo</h2>
//             <ul className='desktop'>
//                 {HeaderOptions.map((option) => {
//                     return (
//                         <li>
//                             <a href={option.link} target="blank">{option.label}</a>
//                         </li>
//                     )
//                 })}
//             </ul>

//             <div className='mobile'>
//                 <GiHamburgerMenu  className="menu-icon" onClick={() => setMenuOpen(true)}/>

//                {
//                 menuOpen ?
//                   <div className="main-menu">
//                     <ImCross  className="menu-icon" onClick={() => setMenuOpen(false)}/>
                    
//                     <ul>
//                         {HeaderOptions.map((option) => {
//                             return (
//                                 <li>
//                                     <a href={option.link} target="blank">{option.label}</a>
//                                 </li>
//                             )
//                         })}
//                     </ul>
//                 </div> :    null
//                }


               

//             </div>

//         </div>
//     )

// }

// export default Header











import { GiHamburgerMenu } from "react-icons/gi";
import { ImCross } from "react-icons/im";
import "./Header.scss";
import { useState } from "react";

function Header() {
  const HeaderOptions = [
    { label: "Home", link: "https://github.com/" },
    { label: "About", link: "https://github.com/" },
    { label: "Contact", link: "https://github.com/" },
    { label: "Gallery", link: "https://github.com/" },
  ];

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <h2 className="logo">Logo</h2>

      {/* Desktop */}
      <ul className="desktop">
        {HeaderOptions.map((option) => (
          <li key={option.label}>
            <a href={option.link} target="_blank" rel="noreferrer">
              {option.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile */}
      <div className="mobile">
        <GiHamburgerMenu
          className="menu-icon"
          onClick={() => setMenuOpen(true)}
        />

        {menuOpen && (
          <div className="main-menu">
            <ImCross
              className="menu-icon"
              onClick={() => setMenuOpen(false)}
            />

            <ul>
              {HeaderOptions.map((option) => (
                <li key={option.label} onClick={() => setMenuOpen(false)}>
                  <a href={option.link} target="_blank" rel="noreferrer">
                    {option.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;