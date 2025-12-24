function UseStateEff() {
    let isActive = false;
    return <>{isActive && <p>Inside</p>}</>;
}
export default UseStateEff;