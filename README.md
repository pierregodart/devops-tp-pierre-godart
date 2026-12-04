# devops-tp-pierre-godart

# DevOps TP - Pierre Godart

## Présentation

Projet réalisé dans le cadre d'un TP DevOps. Il s'agit d'une application de gestion de tâches composée d'un frontend, d'un backend Node.js/Express et de fichiers de déploiement.

## Technologies

* Node.js
* Express
* HTML / CSS / JavaScript
* Docker
* Kubernetes
* Terraform

## Structure

```text
.
├── backend/
├── frontend/
├── deployment.yaml
├── main.tf
└── README.md
```

## API

| Méthode | Route            |
| ------- | ---------------- |
| GET     | `/api/tasks`     |
| POST    | `/api/tasks`     |
| PUT     | `/api/tasks/:id` |
| DELETE  | `/api/tasks/:id` |

## Docker

```bash
docker build -t task-manager .
docker run -p 3000:3000 task-manager
```

## Kubernetes

```bash
kubectl apply -f deployment.yaml
```

## Terraform

```bash
terraform init
terraform plan
terraform apply
```

## Auteur

Pierre Godart
