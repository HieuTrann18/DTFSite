import HomePage from "@pages/HomePage/HomePage";
import AboutMe from "@pages/AboutMe/AboutMe";
import Skills from "@pages/Skills/Skills";
import Projects from "@pages/Projects/Projects";
import Experience from "@pages/Experience/Experience";
const routers = [
  {
    path: "/",
    element: HomePage,
  },
  {
    path: "/ve-toi",
    element: AboutMe,
  },
  {
    path: "/du-an",
    element: Projects,
  },
  {
    path: "/ki-nang",
    element: Skills,
  },
  {
    path: "/kinh-nghiem",
    element: Experience,
  },
];

export default routers;
