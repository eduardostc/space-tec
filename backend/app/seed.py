"""Seed the database with initial example data."""
from datetime import datetime, timezone, timedelta
from app.database import SessionLocal
from app.models import Profile, Activity


def seed_database():
    db = SessionLocal()

    # Check if already seeded
    if db.query(Profile).count() > 0:
        db.close()
        return

    # Create example profiles
    porto_digital = Profile(
        id="seed-porto-digital",
        username="portodigital",
        display_name="Porto Digital",
        actor_type="Empresa/Indústria",
        organization="Porto Digital",
        bio="Parque tecnológico referência em inovação no Nordeste brasileiro, impulsionando o ecossistema de tecnologia espacial de Recife.",
        website="https://www.portodigital.org",
    )

    ufpe = Profile(
        id="seed-ufpe",
        username="ufpe.espacial",
        display_name="UFPE - Centro de Tecnologia Espacial",
        actor_type="Universidade/Academia",
        organization="Universidade Federal de Pernambuco",
        bio="Núcleo de pesquisa em sensoriamento remoto, dados geoespaciais e inteligência artificial aplicada ao espaço.",
        website="https://www.ufpe.br",
    )

    emprel = Profile(
        id="seed-emprel",
        username="emprel.recife",
        display_name="EMPREL",
        actor_type="Governo/Setor Público",
        organization="Empresa Municipal de Informática - Prefeitura do Recife",
        bio="Responsável pela infraestrutura digital da cidade, incluindo plataformas de dados abertos e identidade digital do cidadão.",
        website="https://www.emprel.gov.br",
    )

    cesar = Profile(
        id="seed-cesar",
        username="cesar.school",
        display_name="CESAR School",
        actor_type="Universidade/Academia",
        organization="CESAR - Centro de Estudos e Sistemas Avançados do Recife",
        bio="Instituição de ensino e inovação focada em tecnologias emergentes e formação de talentos para a economia digital.",
        website="https://www.cesar.school",
    )

    db.add_all([porto_digital, ufpe, emprel, cesar])
    db.commit()

    # Create example activities
    now = datetime.now(timezone.utc)

    activities = [
        Activity(
            id="seed-act-1",
            title="Hackathon Space Tech Recife 2026",
            description="Maratona de inovação focada em soluções de dados espaciais para cidades inteligentes. Equipes multidisciplinares desenvolverão protótipos usando dados de satélite para resolver desafios urbanos.",
            category="Evento",
            external_link="https://portodigital.org/hackathon-spacetech",
            author_id="seed-porto-digital",
            created_at=now - timedelta(days=2),
        ),
        Activity(
            id="seed-act-2",
            title="Pesquisa: Monitoramento Urbano via Satélite com IA",
            description="Projeto de pesquisa que utiliza imagens de satélite e deep learning para monitorar expansão urbana, áreas de risco e cobertura vegetal na Região Metropolitana do Recife.",
            category="Pesquisa",
            external_link="https://ufpe.br/pesquisa/monitoramento-satelite",
            author_id="seed-ufpe",
            created_at=now - timedelta(days=5),
        ),
        Activity(
            id="seed-act-3",
            title="Plataforma Recife Dados Espaciais - Open Data",
            description="Lançamento da plataforma municipal de dados geoespaciais abertos, integrando informações de sensoriamento remoto com dados urbanos para gestão pública baseada em evidências.",
            category="Projeto Produtivo",
            external_link="https://dados.recife.pe.gov.br/espacial",
            author_id="seed-emprel",
            created_at=now - timedelta(days=8),
        ),
        Activity(
            id="seed-act-4",
            title="Curso: Introdução à Economia de Dados Espaciais",
            description="Programa de capacitação gratuito sobre fundamentos de tecnologia espacial, análise de dados geoespaciais e oportunidades de negócio no setor NewSpace.",
            category="Educação",
            external_link="https://cesar.school/cursos/dados-espaciais",
            author_id="seed-cesar",
            created_at=now - timedelta(days=12),
        ),
        Activity(
            id="seed-act-5",
            title="Consórcio Nordeste Espacial - Parceria Público-Privada",
            description="Iniciativa para criar um consórcio regional de empresas e universidades focado no desenvolvimento de microssatélites e serviços baseados em dados orbitais.",
            category="Projeto Produtivo",
            external_link="https://portodigital.org/consorcio-espacial",
            author_id="seed-porto-digital",
            created_at=now - timedelta(days=15),
        ),
    ]

    db.add_all(activities)
    db.commit()
    db.close()
    print("✅ Database seeded with initial data.")


if __name__ == "__main__":
    from app.database import Base, engine
    Base.metadata.create_all(bind=engine)
    seed_database()
