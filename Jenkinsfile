pipeline {
    agent any

    options {
        timeout(time: 15, unit: 'MINUTES')
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    environment {
        IMAGE = "rishavsingh09/concept"
        TAG   = "v${BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                script {
                    // Multibranch sets BRANCH_NAME; a single Pipeline job sets GIT_BRANCH (origin/main)
                    def b = env.BRANCH_NAME ?: env.GIT_BRANCH ?: 'unknown'
                    env.CURRENT_BRANCH = b.replaceFirst('^origin/', '')
                    echo "Branch: ${env.CURRENT_BRANCH}"
                }
            }
        }

        stage('Test') {
            steps {
                dir('app') {
                    sh 'npm install'
                    sh 'npm test || echo "no tests yet"'
                }
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t $IMAGE:$TAG app/'
            }
        }

        stage('Docker Push') {
            when { environment name: 'CURRENT_BRANCH', value: 'main' }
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

        stage('Deploy') {
            when { environment name: 'CURRENT_BRANCH', value: 'main' }
            steps {
                sh 'kubectl set image deployment/practice-concept practice-concept=$IMAGE:$TAG'
                sh 'kubectl rollout status deployment/practice-concept --timeout=120s'
            }
            post {
                failure {
                    sh 'kubectl rollout undo deployment/practice-concept'
                }
            }
        }
    }

    post {
        always {
            sh 'docker logout || true'
        }
    }
}
