type FooterP={
children: React.ReactNode;
}
const Footer=({children}:FooterP)=>{
    return(
        <footer>
            <li>{children}</li>
        </footer>
    )
}
export default Footer;