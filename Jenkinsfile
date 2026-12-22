pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Check tools') {
            steps {
                sh 'docker --version'
                sh 'kubectl version --client'
                sh 'node --version || true'
            }
        }
    }
}
