//npm run build
import { fetcher } from "../javium.js";
document.querySelector(".fetched")?.addEventListener("click", () => fetcher());
var equipment;
(function (equipment) {
    equipment[equipment["drills"] = 0] = "drills";
    equipment[equipment["phone"] = 1] = "phone";
    equipment[equipment["bottle"] = 2] = "bottle";
})(equipment || (equipment = {}));
let jonathan = {
    name: "john",
    value: 23,
    real: true
};
let caterpillar = {
    name: "willy",
    value: 321,
    real: false,
    carrying: equipment.drills,
    fact: "might be real"
};
let input = document.querySelector("#field");
let savebutton = document.querySelector(".save");
savebutton?.addEventListener("click", () => {
    document.cookie = "username=" + input?.value;
});
if (input) {
    input.value = document.cookie.split("=")[1];
}
//# sourceMappingURL=index.js.map