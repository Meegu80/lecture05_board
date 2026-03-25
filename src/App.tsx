import {BrowserRouter, Route, Routes} from "react-router";
import Detail from "./Detail.tsx";
import Home from "./Home.tsx";

const App = () => {
  
// 렌더링 파트(JSX & TSX = 태그를 사용할 수 있게해주는 구간)=================================================================== 
    return (
        <div>
            <BrowserRouter>
                <Routes>
                    <Route path={"/detail/:id"} element={<Detail/>} />
                    <Route path={"/"} element={<Home/>} />
                    <Route/>

                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default App;





















