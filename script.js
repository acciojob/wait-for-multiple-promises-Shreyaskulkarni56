
const output = document.getElementById("output");

function createPromise() {
  const time = Math.floor(Math.random() * 3) + 1;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(time);
    }, time * 1000);
  });
}

const promises = [
  createPromise(),
  createPromise(),
  createPromise()
];

Promise.all(promises).then((results) => {

  // Maximum time among all promises
  const totalTime = Math.max(...results);

  output.innerHTML = "";

  results.forEach((time, index) => {
    output.innerHTML += `
      <tr>
        <td>Promise ${index + 1}</td>
        <td>${time.toFixed(3)}</td>
      </tr>
    `;
  });

  output.innerHTML += `
    <tr>
      <td><strong>Total</strong></td>
      <td><strong>${totalTime.toFixed(3)}</strong></td>
    </tr>
  `;
});
