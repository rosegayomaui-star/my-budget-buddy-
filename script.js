let budget = localStorage.getItem("budget") || 0
let expenses = JSON.parse(localStorage.getItem("expenses")) || []

function setBudget() {
  let input = document.getElementById("budgetInput").value
  budget = Number(input)
  localStorage.setItem("budget", budget)
  updateUI()
}

function addExpense(){
  let name = document.getElementById("expenseName").value
  let amount = Number(document.getElementById("expenseAmount").value)
  if(name === "" || amount === 0) return
  expenses.push({name, amount})
  localStorage.setItem("expenses", JSON.stringify(expenses))
  updateUI()
}

function clearAll(){
  localStorage.clear()
  budget = 0
  expenses = []
  updateUI()
}

function updateUI(){
  let list = document.getElementById("expenseList")
  list.innerHTML = ""
  let total = 0
  expenses.forEach(expense => {
    let li = document.createElement("li")
    li.textContent = expense.name + " - ₱" + expense.amount
    list.appendChild(li)
    total += expense.amount
  })
  document.getElementById("budget").textContent = budget
  document.getElementById("total").textContent = total
  document.getElementById("balance").textContent = budget - total
}
updateUI()