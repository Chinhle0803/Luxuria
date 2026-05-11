import Header from "../components/Header";
import Footer from "../components/Footer/index";

function DefaultLayout({children}) {
    return ( 
        <div>
            <Header/>
            <div className="content" style={{overflow:"hidden"}}>
                {children}
            </div>
            <Footer/>
        </div>
     );
}

export default DefaultLayout;