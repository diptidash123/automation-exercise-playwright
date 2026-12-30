pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Install Chromium') {
            steps {
                sh 'npx playwright install chromium'
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                sh 'npx playwright test'
            }
        }
    }

    post {
        always {

            // Publish JUnit Test Results
            junit(
                testResults: 'test-results/results.xml',
                allowEmptyResults: true
            )

            // Archive Playwright Reports and Test Results
            archiveArtifacts(
                artifacts: 'playwright-report/**, test-results/**',
                allowEmptyArchive: true
            )

            // Publish Playwright HTML Report
            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])

            // Send Email Notification
            emailext(
                to: 'diptiranjandasdipti@gmail.com',
                subject: "Playwright Test ${currentBuild.currentResult} - Build #${env.BUILD_NUMBER}",
                mimeType: 'text/html',
                body: """
                    <h2>Playwright Automation Results</h2>

                    <p><b>Project:</b> E-commerce AutomationExercise Framework</p>

                    <p><b>Build Number:</b>
                    ${env.BUILD_NUMBER}</p>

                    <p><b>Status:</b>
                    ${currentBuild.currentResult}</p>

                    <p><b>Build URL:</b>
                    <a href="${env.BUILD_URL}">
                    View Jenkins Build</a></p>

                    <p>Check Jenkins for the detailed
                    Playwright execution report.</p>
                """
            )
        }
    }
}