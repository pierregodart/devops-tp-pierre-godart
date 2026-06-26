// Demande la permission pour les notifications
if ("Notification" in window) {
    Notification.requestPermission();
}

function add() {
    const task = document.getElementById("task").value;
    const urgence = document.getElementById("urgence").value;

    if (task === "") return;

    const li = document.createElement("li");
    li.innerHTML = `${task} - <strong>${urgence.toUpperCase()}</strong>`;
    document.getElementById("list").appendChild(li);

    // Notification selon l'urgence
    if (Notification.permission === "granted") {

        let titre = "";
        let message = "";

        switch (urgence) {
            case "haute":
                titre = "🚨 Tâche urgente";
                message = `"${task}" doit être traitée immédiatement !`;
                break;

            case "moyenne":
                titre = "⚠️ Tâche importante";
                message = `"${task}" est à faire prochainement.`;
                break;

            case "faible":
                titre = "ℹ️ Nouvelle tâche";
                message = `"${task}" a été ajoutée.`;
                break;
        }

        new Notification(titre, {
            body: message
        });
    }

    document.getElementById("task").value = "";
}