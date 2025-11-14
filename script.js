
  function calculate() {
    const distance = parseFloat(document.getElementById("distance").value);
    const mileage = parseFloat(document.getElementById("mileage").value);
    const price = parseFloat(document.getElementById("price").value);
    if (
      !distance ||
      !mileage ||
      !price ||
      distance <= 0 ||
      mileage <= 0 ||
      price <= 0
    ) {
      alert("Please enter valid values");
      return;
    }
    const fuelNeeded = distance / mileage;
    const cost = fuelNeeded * price;
    document.getElementById("fuelReq").textContent = fuelNeeded.toFixed(2);
    document.getElementById("totalCost").textContent = cost.toFixed(2);
    document.getElementById("resultBox").style.display = "block";
  }