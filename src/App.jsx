import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'; 
import Header from './components/Header';
import MyCard from './components/Mycard';
import Footer from './components/Footer'
function App() {
  return (
    <>
      <Header titulo="Adopta Un gatito"/>
      <div className="cards-container">
        <MyCard
          image="https://preview.redd.it/some-cute-cat-pics-for-yall-v0-z97x696n8ioc1.jpg?width=640&crop=smart&auto=webp&s=f03dc79cd0786c6cdab39c3b4547b0f72f99d844"
          title="Gatitos Tiernos en busca de amor"
          colorButton="primary"
          tagColor="success"
          tagText="Gatos"
          textButton="British Shorthair"
        />
        <MyCard
          image="https://i.etsystatic.com/41972288/r/il/cc4598/5508988011/il_570xN.5508988011_6bts.jpg"
          title="Gatito Gruñón pero abrazable"
          colorButton="primary"
             tagColor="warning"
          tagText="Gato Gruñon"
          textButton="Persa"
        />
        <MyCard
          image="https://www.anipedia.net/imagenes/panteras-negras.jpg"
          title="Gatito Bonito y exótico"
          colorButton="primary"
          tagColor="info"
          tagText="Gato Exotico muy abrazable"
          textButton="Pantera Negra"
        />
        <MyCard
          image="https://www.selwo.es/content/dam/swa/images/descubre-el-zoo/especies-y-territorios/animales/guepardo/Guepardo-Selwo-Aventura-main.jpg"
          title="Un gatito grande y tierno pero no muy doméstico"
          colorButton="primary"
            tagColor="danger"
          tagText="Gato Exotico pero algo violento"
          textButton="Guepardo"
        />
      </div>
       <Footer />
    </>
  );
}
export default App