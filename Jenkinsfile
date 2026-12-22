pipeline {
    agent any

    environment {
        IMAGE = "rishavsingh09/concept"
        TAG   = "v${BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Docker Build') {
            steps {
                sh 'docker build -t $IMAGE:$TAG app/'
            }
        }
        stage('Docker Push') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub',
                    usernameVariable: 'DH_USER',
                    passwordVariable: 'DH_PASS')]) {
                    sh 'echo $DH_PASS | docker login -u $DH_USER --password-stdin'
                    sh 'docker push $IMAGE:$TAG'
                }
            }
        }
    }

    post {
        always { sh 'docker logout || true' }
    }
}
