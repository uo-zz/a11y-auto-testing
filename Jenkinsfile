/*
 * Jenkinsfile to run Accessibility auto-testing.
 *
 * This file should be included in each repo which is pipelined with Jenkins.
 * 08/01/2025
 * Leave this file as a placeholder. Since we already have DubBot service, we
 * don't need to re-invent the wheel building up a pipeline.
 * 
 */
pipeline {
    agent any
    environment {
        /*UO_GIT_REPO_URL = ''
        CYPRESS_REPORT_PATH = ''*/
    }
    stages {
        stage('Install Environment') {
            steps {
                echo 'Install Cypress, AXE.'
                sh 'npm install'
                sh 'npm install cypress axe-core cypress-axe --save-dev'
            }
        }
        stage('Run Auto-testing') {
            steps {
                echo 'Start testing.'
                sh 'npx cypress run'
            }
        }
    }
}