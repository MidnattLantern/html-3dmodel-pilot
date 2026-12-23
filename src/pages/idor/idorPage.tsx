import { useEffect } from "react";
import "./IdorPage.scss";
import { Route, Routes } from "react-router";
import ProjectsDirectory from "../../components/projectsDirectory/ProjectsDirectory";
import symbolPreviewImage from "../../assets/idor-assets/preview/idor-symbol-preview.webp";
import shrinePreviewImage from "../../assets/idor-assets/preview/idor-shrine-preveiw.webp";
import templePreviewImage from "../../assets/idor-assets/preview/idor-exterior-preveiw.webp"
import IdorSymbolPage from "./idor-symbol/IdorSymbolPage";
import IdorShrinePage from "./idor-shrine/IdorShrinePage";
import IdorTempleExteriorPage from "./idor-temple-exterior/IdorTempleExteriorPage";

function DisplayIdorPage() {
    useEffect(() => {
        document.title = "Idoria | Idor";
    }, []);

    const projectsDirectory = [
        {
            name: "Symbol",
            linkTo: "symbol",
            previewImage: symbolPreviewImage
        },
        {
            name: "Shrine",
            linkTo: "shrine",
            previewImage: shrinePreviewImage
        },
        {
            name: "Temple Exterior",
            linkTo: "temple-exterior",
            previewImage: templePreviewImage
        }
    ];

    return (
        <div className="idor-page-view">
            <h1>Idor God</h1>
            <ProjectsDirectory projectsDirectory={projectsDirectory}/>
        </div>
    );
};

function IdorPage() {
    return (
        <Routes>
            <Route index element={<DisplayIdorPage/>}/>
            <Route path="symbol" element={<IdorSymbolPage/>}/>
            <Route path="shrine" element={<IdorShrinePage/>}/>
            <Route path="temple-exterior" element={<IdorTempleExteriorPage/>}/>
        </Routes>
    )
};

export default IdorPage;
