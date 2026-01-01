import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Imagehead from "./components/HeadingImage";
import Layout from "./components/Layout";
import Sigin from "./components/Sigin";
import Registration from "./components/Registration";

import routesConfig from "./Config/routes";

function App() {
  // ✅ All routes stored in one place

  return (
    <div>
      <BrowserRouter>
        {/* this supense is a react bulit in componet that has us make our routh lazy while fetching it or display something while fecthing */}
        <Suspense fallback={<div className="p-4 text-center">loading ...</div>}>
          <Routes>
            {/* ✅ This is the parent route */}
            <Route path="/" element={<Layout />}>
              {/* ✅ Dynamically load all routes */}
              {routesConfig.main.map((route, index) => (
                <Route key={index} path={route.path} element={route.element} />
              ))}

              {routesConfig.Categories.map((route, index) => (
                <Route key={index} path={route.path} element={route.element} />
              ))}

              {Object.values(routesConfig.subCategories)
                .flat()
                .map((route, index) => (
                  <Route
                    key={index}
                    path={route.path}
                    element={route.element}
                  />
                ))}
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </div>
  );
}

export default App;
