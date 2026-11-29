// Declarative pipeline. Works on Linux agents (sh) and Windows agents (bat).
def run(String cmd) { return isUnix() ? sh(script: cmd, returnStatus: true) : bat(script: cmd, returnStatus: true) }

pipeline {
  agent any

   environment {
    IMAGE = 'playwright-framework'
    CONTAINER = "pw-run-${env.BUILD_NUMBER}"
    PATH = "C:\\Users\\aniqa\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin;${env.PATH}"
  }

  triggers {
    githubPush()               // build on every push (needs a GitHub webhook)
    cron('H 2 * * *')          // and nightly
  }

  options {
    timestamps()
    timeout(time: 30, unit: 'MINUTES')
  }

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Clean old results') {
      steps {
        script {
          for (d in ['allure-results', 'allure-report', 'playwright-report', 'screenshots', 'logs']) {
            dir(d) { deleteDir() }
          }
        }
      }
    }

    stage('Build Docker image') {
      steps {
        script {
          if (run("docker build -t ${IMAGE}:${env.BUILD_NUMBER} .") != 0) { error 'Docker build failed' }
        }
      }
    }

    stage('Run UI + API tests in container') {
      steps {
        script {
          // Do not fail here: we still need to copy the reports out of the container.
          def code = 1
          withCredentials([usernamePassword(credentialsId: 'adactin-credentials', usernameVariable: 'ADACTIN_USER', passwordVariable: 'ADACTIN_PASS')]) {
            // "-e NAME" (no value) forwards the variable without printing the secret
            code = run("docker run --name ${CONTAINER} -e ADACTIN_USER -e ADACTIN_PASS ${IMAGE}:${env.BUILD_NUMBER}")
          }
          run("docker cp ${CONTAINER}:/app/allure-results ./allure-results")
          run("docker cp ${CONTAINER}:/app/playwright-report ./playwright-report")
          run("docker cp ${CONTAINER}:/app/screenshots ./screenshots")
          run("docker cp ${CONTAINER}:/app/logs ./logs")
          run("docker rm -f ${CONTAINER}")
          if (code != 0) { currentBuild.result = 'UNSTABLE' }   // test failures -> unstable, not broken
        }
      }
    }
  }

  post {
    always {
      archiveArtifacts artifacts: 'screenshots/**, logs/**, playwright-report/**', allowEmptyArchive: true
      // Requires the "Allure Jenkins Plugin" (Manage Jenkins > Plugins) + an Allure Commandline tool in Global Tool Configuration
      allure includeProperties: false, jdk: '', results: [[path: 'allure-results']]
      // Requires the "HTML Publisher" plugin - fallback if Allure plugin is not available
      publishHTML(target: [reportDir: 'playwright-report', reportFiles: 'index.html', reportName: 'Playwright HTML Report', keepAll: true, allowMissing: true, alwaysLinkToLastBuild: true])
    }
  }
}


