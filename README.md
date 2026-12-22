# Kubernetes Node.js Practice App

A tiny Express app with two pages and Kubernetes-friendly endpoints.

## 1. Run locally

```bash
cd app
npm install
npm start
```

Open http://localhost:3000/page1 and http://localhost:3000/page2.

## 2. Build and push the image

From the `app` directory:

```bash
docker build -t YOUR_DOCKERHUB_USERNAME/k8s-node-practice:1.0 .
docker push YOUR_DOCKERHUB_USERNAME/k8s-node-practice:1.0
```

Edit `k8s/03-deployment.yaml` and replace `YOUR_DOCKERHUB_USERNAME` with your Docker Hub username.

## 3. Deploy to Kubernetes

From the project root:

```bash
kubectl apply -f k8s/01-configmap.yaml
kubectl apply -f k8s/02-secret.yaml
kubectl apply -f k8s/03-deployment.yaml
kubectl apply -f k8s/04-service.yaml
kubectl apply -f k8s/05-ingress.yaml
```

Check resources:

```bash
kubectl get pods,deploy,svc,ingress
kubectl describe ingress node-practice-ingress
```

Your cluster must have an Ingress controller installed. For local testing, map `practice.local` to your Ingress controller's IP in your machine's hosts file, then visit:

- http://practice.local/page1
- http://practice.local/page2

If you are using a cloud load balancer, use the Ingress address and configure DNS instead of editing a local hosts file.

## 4. Useful practice exercises

1. Scale replicas: `kubectl scale deployment node-practice --replicas=4`
2. Change the ConfigMap message, apply it, then restart: `kubectl rollout restart deployment/node-practice`
3. Change the Secret value and observe the app after restart.
4. Break the readiness probe path and observe pod readiness.
5. Change the Service to NodePort and test access without Ingress.
6. Add a second Deployment and Service, then route `/page2` to that second Service.
7. Add TLS to the Ingress using a Kubernetes TLS Secret.
8. Try rolling updates, rollback, namespaces, labels, annotations, NetworkPolicy, and HPA.

Note: HPA requires a metrics provider such as metrics-server. For HPA, first install/enable metrics-server, then create an HPA targeting this Deployment. The sample resource requests are included for CPU-based scaling.

## Routes

- `/page1` — first page
- `/page2` — second page
- `/health` — liveness check
- `/ready` — readiness check
- `/api/info` — JSON with app, environment, and pod hostname
