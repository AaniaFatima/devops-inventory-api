pipeline {
    agent any

    options {
        disableConcurrentBuilds()
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh '''
                    docker run --rm \
                    -u "$(id -u):$(id -g)" \
                    -e HOME=/tmp \
                    -v "$WORKSPACE:/app" \
                    -w /app node:22-alpine npm ci
                '''
            }
        }

        stage('Run Tests') {
            steps {
                sh '''
                    docker run --rm \
                    -u "$(id -u):$(id -g)" \
                    -e HOME=/tmp \
                    -v "$WORKSPACE:/app" \
                    -w /app node:22-alpine npm test
                '''
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t inventory-api:${BUILD_NUMBER} .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                    if docker container inspect inventory-api >/dev/null 2>&1; then
                        docker rm -f inventory-api
                    fi

                    docker run -d \
                    --name inventory-api \
                    --restart unless-stopped \
                    -p 3000:3000 \
                    inventory-api:${BUILD_NUMBER}

                    sleep 5

                    curl --fail --retry 10 --retry-all-errors --retry-delay 2 --max-time 10 http://127.0.0.1:3000/health
                '''
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully.'
        }

        failure {
            echo 'Pipeline failed. Check the failed stage.'
        }
    }
}