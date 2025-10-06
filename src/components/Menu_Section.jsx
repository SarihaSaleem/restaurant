function Menu() {
  return (
    <section className="menu" id="menu">
        <h2>Our Menu</h2>
        <div className="menu-items">
            <div className="menu-item">
                <h3>Grilled Salmon</h3>
                <p>Fresh salmon grilled to perfection, served with seasonal vegetables.</p>
                <span>$25.00</span>
            </div>
            <div className="menu-item">
                <h3>Steak Frites</h3>
                <p>Juicy steak served with crispy fries and a side of garlic butter.</p>
                <span>$30.00</span>
            </div>
            <div className="menu-item">
                <h3>Caesar Salad</h3>
                <p>Crisp romaine lettuce with Caesar dressing, croutons, and Parmesan cheese.</p>
                <span>$12.00</span>
            </div>
        </div>
    </section>
  );
}
export default Menu;