pipeline {
    agent any

    environment {
        IMAGE_NAME     = 'inventory-api'
        CONTAINER_NAME = 'inventory-api'
        APP_PORT       = '3000'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'node --version && npm --version'
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh "docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} -t ${IMAGE_NAME}:latest ."
            }
        }

        stage('Deploy on EC2') {
            steps {
                sh "docker rm -f ${CONTAINER_NAME} || true"
                sh "docker run -d --name ${CONTAINER_NAME} --restart unless-stopped -p ${APP_PORT}:3000 ${IMAGE_NAME}:latest"
                sh "sleep 5 && curl -sf http://localhost:${APP_PORT}/health"
            }
        }
    }

    post {
        success { echo 'Pipeline succeeded - application deployed.' }
        failure { echo 'Pipeline failed - deployment was blocked.' }
    }
}
