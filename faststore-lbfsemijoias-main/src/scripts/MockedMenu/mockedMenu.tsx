import { headerNavItems } from "../../components/general/Header/headerMock";

// Header para validação em cenários de JS desativado. (LIVE SEO)]

const MockedHeader = () => {
  return (
    <>
      <style>
        {`

        header{
            box-shadow: 0 2px 4px rgba(0, 0, 0, .1);
        }
   .logoWrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 2px solid #c1b1a2;
  padding-block: 10px;
  margin-bottom: 1rem;
}

.navMenu {
  display: flex;
  gap: 1.3rem;
  justify-content: center;
}
  .menuItemWrapper{
  position: relative;
}
.menuItemWrapper:hover  .submenu-nav {
  opacity: 1;
  pointer-events: all;
  visibility: visible;
}

.menuItemOption{
    display: flex;
    width: 100%;
    justify-content: center;
    padding: 0;
    height: 41px;
    align-items: center;
    position: relative;
    font-size: 14px;
    color: #615756;
    font-weight:500;
    text-decoration:none;
}

.submenu-nav{
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
  transition: all 300ms ease;
  position:absolute;
    background: #fff;
    border-radius: 0 0 16px 16px;
    width: 315px;
    padding: 25px 30px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    pointer-events: auto;
    box-shadow: 0 4px 20px rgba(0,0,0,.1);
    z-index: 1000;
    margin-top: -2px
}

.submenuList{
padding 0;
margin : 0 ;
list-style:none;
display:flex;
gap:1rem;
flex-direction:column;
}

.submenuListItem{
    color: rgb(97, 87, 86);
    font-weight: 400;
    font-style: normal;
    text-decoration: none;
}
    `}
      </style>
      <header>
        <div className="logoWrapper">
          <img
            src="https://www.lbfjoias.com.br/_next/static/media/Logo.fb7bf19c.svg"
            alt="logo lbf"
            title="logo lbf"
          />
        </div>
        <nav className="navMenu">
          {headerNavItems?.map(({ label, bold, submenu, link }) => {
            return (
              <div key={label} className="menuItemWrapper" style={{position:"relative"}}>
                <a href={link} className="menuItemOption">
                  {label}
                </a>
                {submenu && (
                  <>
                    <nav aria-label="Navegação do submenu" className="submenu-nav">
                      <ul className="submenuList">
                        {submenu.map((item, index) => {
                          return (
                            <li
                            className="submenuListItem"
                              style={{ listStyle: "none" }}
                              aria-label="Link de navegação"
                            >
                              <a
                                href={item.href}
                                title={`${item.label} - LBF Semijoias`}
                                style={{
                                  color: item.color || "#615756",
                                  fontWeight: item.weight || 400,
                                  fontStyle:
                                    item.style === "italic"
                                      ? "italic"
                                      : "normal",
                                  textDecoration:
                                    item.style === "underline"
                                      ? "underline"
                                      : "none",
                                }}
                              >
                                {item.label}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </nav>
                  </>
                )}
              </div>
            );
          })}
        </nav>
      </header>
    </>
  );
};
export default MockedHeader;
