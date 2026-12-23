import { useEffect } from "react";
import Gallery from "../../../components/Gallery/Gallery";
import { Route, Routes } from "react-router";
import PreviewIdorTempleExteriorLarge from "../../../assets/idor-assets/downloadable/idor-exterior-large.jpg";
import DownloadIdorTempleExteriorCompressed from "../../../assets/idor-assets/downloadable/idor-exterior-1mb.jpg";
import DownloadIdorTempleExteriorPreview from "../../../assets/idor-assets/preview/idor-exterior-preveiw.webp";
import ProjectsDNA from "../../../components/projectsDNA/projectsDNA";
import ProjectsDNAData from "./projectsDNA.json";

const IdorSymbolItems = [
    {
        title: "Original",
        previewSource: DownloadIdorTempleExteriorPreview,
        downloadSource: PreviewIdorTempleExteriorLarge,
        compressedDownloadSource: DownloadIdorTempleExteriorCompressed,
        useWideAspectRatio: true
    }
];

function DisplayIdorTempleExteriorPage() {
    useEffect(() => {
        document.title = "Idoria | Idor | Temple Exterior";
    }, []);

    return (
        <>
            <Gallery deity="Idor" projectName="Temple Exterior" items={IdorSymbolItems} goBackURLDestination="/Idor-god"/>
            <ProjectsDNA projectName="Idor Temple Exterior" projectsDNA={ProjectsDNAData}/>
        </>
    )
};

function IdorTempleExteriorPage() {
    return (
        <Routes>
            <Route index element={<DisplayIdorTempleExteriorPage/>}/>
        </Routes>
    );
};

export default IdorTempleExteriorPage;