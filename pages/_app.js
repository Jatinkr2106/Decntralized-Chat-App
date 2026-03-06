// problem aa rhi thi kyuki _app.js k jgh app.js likha tha 
import '../styles/globals.css';
import { ChatAppProvider } from "../Context/ChatAppContext";
import {NavBar} from "../Components/index";


function MyApp({ Component, pageProps }) {
    return (
      <div>
        <ChatAppProvider>
          <NavBar />
          <Component {...pageProps} />
        </ChatAppProvider>
      </div>
    );
}  <NavBar />
export default MyApp; 