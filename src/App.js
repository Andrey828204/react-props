import CardList from "./components/CardList/CardList";

const cardsData = [
  {
    id: 1,
    title: "Подорож у гори",
    description: "Гарний відпочинок серед високих гір.",
    image: "https://plus.unsplash.com/premium_photo-1751906599182-0dd347e1422f?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 2,
    title: "Нічне місто",
    description: "Яскраві вогні великого міста.",
    image: "https://plus.unsplash.com/premium_photo-1669927131902-a64115445f0f?q=80&w=1175&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 3,
    title: "Гірська природа",
    description: "Красивий гірський пейзаж під сонцем.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 4,
    title: "Морський берег",
    description: "Спокійний пляж.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 5,
    title: "Захід сонця",
    description: "Красивий захід сонця.",
    image: "https://images.unsplash.com/photo-1495567720989-cebdbdd97913?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

function App() {
  return (
    <div>
      <h1>React Props Lab</h1>
      <CardList cards={cardsData} />
    </div>
  );
}

export default App;