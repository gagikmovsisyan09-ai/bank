import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import ContentPage from "./pages/ContentPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>

        <Route path="/" element={<Home />} />

        <Route path="/cards" element={
          <ContentPage
            title="Քարտեր"
            description="Բացահայտիր Evoca Bank-ի վճարային քարտերի հնարավորությունները։"
          />
        } />

        <Route path="/loans" element={
          <ContentPage
            title="Վարկեր"
            description="Գտիր քո նպատակներին համապատասխան վարկային առաջարկը։"
          />
        } />

        <Route path="/deposits" element={
          <ContentPage
            title="Ավանդներ"
            description="Ծանոթացիր խնայողությունների և ավանդների առաջարկներին։"
          />
        } />

        <Route path="/accounts" element={
          <ContentPage
            title="Հաշիվներ"
            description="Բացահայտիր բանկային հաշիվների ծառայությունները։"
          />
        } />

        <Route path="/transfers" element={
          <ContentPage
            title="Փոխանցումներ"
            description="Ծանոթացիր դրամական փոխանցումների ծառայություններին։"
          />
        } />

        <Route path="/stock-market" element={
          <ContentPage
            title="Ֆոնդային շուկա"
            description="Ներդրումային ծառայություններ և պարտատոմսեր։"
          />
        } />

        <Route path="/digital-services" element={
          <ContentPage
            title="Թվային ծառայություններ"
            description="Բանկային ծառայություններ թվային միջավայրում։"
          />
        } />

        <Route path="/branches" element={
          <ContentPage
            title="Մասնաճյուղեր և բանկոմատներ"
            description="Գտիր բանկի մասնաճյուղերն ու բանկոմատները։"
          />
        } />

        <Route path="/about" element={
          <ContentPage
            title="Մեր մասին"
            description="Ծանոթացիր Evoca Bank-ի պատմությանն ու գործունեությանը։"
          />
        } />

        <Route path="/tariffs" element={
          <ContentPage
            title="Սակագներ"
            description="Բանկային ծառայությունների սակագներ և պայմաններ։"
          />
        } />

        <Route path="/news" element={
          <ContentPage
            title="Նորություններ"
            description="Ծանոթացիր բանկի վերջին նորություններին։"
          />
        } />

        <Route path="/faq" element={
          <ContentPage
            title="Հաճախ տրվող հարցեր"
            description="Գտիր պատասխաններ հաճախ տրվող հարցերին։"
          />
        } />

      </Route>
    </Routes>
  );
}