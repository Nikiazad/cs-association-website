from datetime import timedelta
from django.core.management.base import BaseCommand,CommandError
from django.db import transaction
from django.utils import timezone
from io import BytesIO
from PIL import Image
from django.core.files.base import ContentFile

from news.models import News
from events.models import Event
from members.models import Member
from magazine.models import Issue
from professors.models import Professor

class Command(BaseCommand):
    help='create or clear demo data'
    def add_arguments(self,parser):
        parser.add_argument('--clear',action='store_true',help='remove demo data')
    def handle(self,*args,**options):
        self.created_files=[]
        try:
            with transaction.atomic():
                self.process_demo_data(*args,**options)
        except Exception:
            for storage,name in self.created_files:
                try:
                    storage.delete(name)
                except Exception as error:
                    self.stderr.write(
                        f"could not delete {name}:{error}")
            raise
        if options['clear']:
            self.stdout.write(self.style.SUCCESS('demo data cleared successfully'))
        else:
            self.stdout.write(self.style.SUCCESS("demo data created successfully"))
    def process_demo_data(self,*args,**options):
        if options["clear"]:
            self.clear_demo_data()
            return
        #check magazine conflicts before creating demo data
        for i in range(1,4):
            slug=f"issue-{i}"
            title=f"demo issue {i}"
            if (Issue.objects.filter(slug=slug).exclude(title=title).exists()
                or
                Issue.objects.filter(issue_number=i).exclude(slug=slug).exists()):
                raise CommandError(f"issue {i} conflicts with existing data")
        now = timezone.now()
        #news
        for i in range(1,9):
            News.objects.update_or_create(slug=f"demo-news-{i}",
                                          defaults={"title":f"demo news {i}",
                                                    "summary":f"summary of demo news {i}",
                                                    "body":f"content of demo news {i}",
                                                    "is_published":i<=6,
                                                    "published_at":(now-timedelta(days=i) if i<=6 else None)})
        #events
        for i in range(1,7):
            if i<=3:
                starts_at=now-timedelta(days=i*7)
            else:
                starts_at=now+timedelta(days=(i-3)*7)
            Event.objects.update_or_create(slug=f"demo-event-{i}",
                                           defaults={"title":f"demo event {i}",
                                                     "description":f"description of demo event {i}",
                                                     "location":f"university",
                                                     "starts_at":starts_at,
                                                     "ends_at":starts_at+timedelta(hours=2),
                                                     "is_published":True})
        #members
        for i in range(1,7):
            member,created=Member.objects.update_or_create(name=f"demo member {i}",
                                                           defaults={"title":("board member" if i<=3 else "association member"),
                                                                     "bio":f"biography of demo member {i}",
                                                                     "order":i,
                                                                     "is_board":i<=3,
                                                                     "is_active":True})
            if i!=6 and not member.photo:
                member.photo.save(f"demo-member-{i}.png",self.create_demo_image(),save=False)
                self.created_files.append((member.photo.storage,member.photo.name))
                member.save(update_fields=["photo"])
        #magazine issues
        for i in range(1,4):
            Issue.objects.update_or_create(slug=f"issue-{i}",defaults={"title":f"demo issue {i}",
                                                                       "issue_number":i,
                                                                       "published_at":now-timedelta(days=(4-i)*30),
                                                                       "is_published":True})
        #professors
        for i in range(1,4):
            Professor.objects.update_or_create(name=f"demo professor {i}",
                                               defaults={"academic_rank":"assistant professor",
                                                         "bio":f"biography of demo professor {i}",
                                                         "research_interests":"computer science",
                                                         "order":i,
                                                         "is_active":True})
    def create_demo_image(self):
        image=Image.new("RGB",(300,300),color="#D1D5DB")
        buffer=BytesIO()
        image.save(buffer,format="PNG")
        return ContentFile(buffer.getvalue()) 
    def remove_demo_photo(self,member):
        if member.photo and member.photo.name.startswith("members/demo-member-"):
            storage=member.photo.storage
            name=member.photo.name
            transaction.on_commit(lambda:storage.delete(name),robust=True) 
    def clear_demo_data(self):
        News.objects.filter(slug__in=[f"demo-news-{i}" for i in range(1,9)]).delete()
        Event.objects.filter(slug__in=[f"demo-event-{i}" for i in range(1,7)]).delete()
        members=Member.objects.filter(name__in=[f"demo member {i}" for i in range(1,7)])
        for member in members:
            self.remove_demo_photo(member)
        members.delete()
        for i in range(1,4):
            Issue.objects.filter(slug=f"issue-{i}",
                             title=f"demo issue {i}",
                             issue_number=i,).delete()
        Professor.objects.filter(name__in=[f"demo professor {i}" for i in range(1,4)]).delete()       