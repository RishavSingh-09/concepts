
pipeline {
    agent any

    environment {
        IMAGE = "rishavsingh09/concept"
        TAG   = "v${BUILD_NUMBER}"
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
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
                    passwordVariable: 'DH_PASS'
                )]) {
                    sh 'echo $DH_PASS | docker login -u $DH_USER --password-stdin'
                    sh 'docker push $IMAGE:$TAG'
                }
            }
        }

        stage('Deploy') {
            steps {
                sh 'kubectl set image deployment/practice-concept practice-concept=$IMAGE:$TAG'

                sh 'kubectl rollout status deployment/practice-concept --timeout=120s'
            }
        }
    }

    post {
        failure {
            sh 'kubectl rollout undo deployment/practice-concept'
        }

        always {
            sh 'docker logout || true'
        }
    }
}

